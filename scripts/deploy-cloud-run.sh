#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

SERVICE_NAME="${SERVICE_NAME:-technical-interviewer}"
REGION="${REGION:-us-east1}"
GCP_PROJECT="${GCP_PROJECT:-technical-interviewer-518611}"
ENV_FILE="${ENV_FILE:-.env}"

if [[ ! -f "$ENV_FILE" ]]; then
  echo "Missing $ENV_FILE — copy .env.example and fill in values." >&2
  exit 1
fi

RUNTIME_ENV_VARS=()
while IFS= read -r line || [[ -n "$line" ]]; do
  line="${line%%#*}"
  line="$(echo "$line" | sed 's/^[[:space:]]*//;s/[[:space:]]*$//')"
  [[ -z "$line" ]] && continue

  key="${line%%=*}"
  value="${line#*=}"

  case "$key" in
    VITE_GOOGLE_CLIENT_ID)
      if [[ -z "$value" ]]; then
        echo "VITE_GOOGLE_CLIENT_ID must be set in $ENV_FILE (used as GOOGLE_CLIENT_ID on Cloud Run)." >&2
        exit 1
      fi
      RUNTIME_ENV_VARS+=("GOOGLE_CLIENT_ID=$value")
      ;;
    GOOGLE_CLIENT_ID)
      RUNTIME_ENV_VARS+=("$line")
      ;;
    OPENAI_API_KEY|DATABASE_URL)
      RUNTIME_ENV_VARS+=("$line")
      ;;
    PORT)
      ;;
    *)
      echo "Ignoring unknown env key in $ENV_FILE: $key" >&2
      ;;
  esac

  if [[ "$key" == "DATABASE_URL" && -z "$value" ]]; then
    echo "DATABASE_URL is required for Cloud Run (PostgreSQL)." >&2
    exit 1
  fi
done < "$ENV_FILE"

if [[ ${#RUNTIME_ENV_VARS[@]} -eq 0 ]]; then
  echo "Set at least OPENAI_API_KEY and DATABASE_URL in $ENV_FILE." >&2
  exit 1
fi

if ! printf '%s\n' "${RUNTIME_ENV_VARS[@]}" | grep -q '^GOOGLE_CLIENT_ID='; then
  echo "VITE_GOOGLE_CLIENT_ID or GOOGLE_CLIENT_ID is required in $ENV_FILE." >&2
  exit 1
fi

RUNTIME_ENV_FILE="$(mktemp)"
trap 'rm -f "$RUNTIME_ENV_FILE"' EXIT

{
  for line in "${RUNTIME_ENV_VARS[@]}"; do
    key="${line%%=*}"
    value="${line#*=}"
    value="${value//\\/\\\\}"
    value="${value//\"/\\\"}"
    printf '%s: "%s"\n' "$key" "$value"
  done
} > "$RUNTIME_ENV_FILE"

echo "Enabling required Google Cloud APIs on ${GCP_PROJECT}..."
gcloud services enable \
  run.googleapis.com \
  cloudbuild.googleapis.com \
  artifactregistry.googleapis.com \
  --project "$GCP_PROJECT" \
  --quiet

DEPLOY_ARGS=(
  gcloud run deploy "$SERVICE_NAME"
  --project "$GCP_PROJECT"
  --source .
  --region "$REGION"
  --allow-unauthenticated
  --port 8080
  --env-vars-file "$RUNTIME_ENV_FILE"
)

if [[ -n "${CLOUD_SQL_CONNECTION_NAME:-}" ]]; then
  DEPLOY_ARGS+=(--add-cloudsql-instances "$CLOUD_SQL_CONNECTION_NAME")
fi

echo "Deploying ${SERVICE_NAME} to Cloud Run (${REGION})..."
"${DEPLOY_ARGS[@]}"

echo ""
echo "Done. Service URL:"
gcloud run services describe "$SERVICE_NAME" \
  --project "$GCP_PROJECT" \
  --region "$REGION" \
  --format='value(status.url)'