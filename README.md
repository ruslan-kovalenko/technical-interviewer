# technical-interviewer

Fullstack project (React + Nest.js). Interaction with OpenAI to generate questions, evaluate answer scores and provide final result with strengths and weaknesses.

![Interview results with AI-evaluated strengths and weaknesses](docs/interview-results-real-scores.png)

**Stack:** React + Vite (frontend), NestJS + Prisma + PostgreSQL (backend).

**Production:** https://technical-interviewer-aqxirn5xya-ue.a.run.app/

## Requirements

- Node.js 20+
- PostgreSQL (database `tech_interviewer`)

## Setup

From the repository root:

```bash
npm install
cd backend && npx prisma migrate deploy
```

Environment:

- Root `.env` — used for Docker (`OPENAI_API_KEY`, `VITE_GOOGLE_CLIENT_ID`, `DATABASE_URL`)
- `backend/.env` — local backend (`DATABASE_URL`, `OPENAI_API_KEY`, `PORT`)
- `frontend/.env` — local frontend (`VITE_GOOGLE_CLIENT_ID`)

Copy `cp .env.example .env` and fill in values.

## Development

```bash
npm run dev
```

- **API:** http://localhost:3000/api/…
- **UI:** http://localhost:5173 (Vite proxies `/api` to the backend)
