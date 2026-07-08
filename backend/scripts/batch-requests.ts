/**
 * Batch HTTP requests to the backend with query params defined as arrays.
 *
 * Usage:
 *   npm run batch:skill-generator
 *   npm run batch:skill-generator:save
 *   BASE_URL=http://localhost:3000 npm run batch:skill-generator
 */

import { mkdir, writeFile } from 'fs/promises';
import { join } from 'path';
import type { QuestionTopic } from '../src/types/QuestionTypes';
import { Competence, FrontendFamework, Level } from '../src/types/UserTypes';

const BASE_URL = process.env.BASE_URL ?? 'http://localhost:3000';
const ENDPOINT = '/ai-skill-generator';
const SAVE_TO_QUESTIONS = process.argv.includes('--save');

const queryParamSets = {
  competence: [Competence.Fullstack, Competence.Backend, Competence.Frontend],
  level: [Level.Junior, Level.Middle, Level.Senior],
  framework: [FrontendFamework.React, FrontendFamework.Vue, FrontendFamework.Angular],
};

type QueryCombo = {
  competence: Competence;
  level: Level;
  framework?: FrontendFamework;
};

type SkillTreeResponse = QuestionTopic[] | { nodes: QuestionTopic[] };

function buildCombos({
  competence,
  level,
  framework,
}: {
  competence: Competence[];
  level: Level[];
  framework: FrontendFamework[];
}): QueryCombo[] {
  const combos: QueryCombo[] = [];

  for (const competenceValue of competence) {
    for (const levelValue of level) {
      if (competenceValue === Competence.Backend) {
        combos.push({ competence: competenceValue, level: levelValue });
        continue;
      }

      for (const frameworkValue of framework) {
        combos.push({
          competence: competenceValue,
          level: levelValue,
          framework: frameworkValue,
        });
      }
    }
  }

  return combos;
}

function buildQueryString({ competence, level, framework }: QueryCombo): string {
  const params = new URLSearchParams({
    competence,
    level,
  });

  if (framework) {
    params.set('framework', framework);
  }

  return params.toString();
}

function buildFilename({ competence, level, framework }: QueryCombo): string {
  const frameworkPart = framework ? `.${framework.toLowerCase()}` : '';

  return `${level.toLowerCase()}.${competence.toLowerCase()}${frameworkPart}.json`;
}

function normalizeResponse(data: SkillTreeResponse): QuestionTopic[] {
  if (Array.isArray(data)) {
    return data;
  }

  if (data && Array.isArray(data.nodes)) {
    return data.nodes;
  }

  throw new Error('Unexpected response shape: expected array or { nodes: [] }');
}

async function runRequest(combo: QueryCombo): Promise<QuestionTopic[]> {
  const query = buildQueryString(combo);
  const url = `${BASE_URL}${ENDPOINT}?${query}`;

  console.log(`→ GET ${url}`);

  const response = await fetch(url);

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`Request failed (${response.status}): ${body}`);
  }

  const data = (await response.json()) as SkillTreeResponse;
  const questions = normalizeResponse(data);

  if (SAVE_TO_QUESTIONS) {
    const questionsDir = join(process.cwd(), 'questions');
    const filename = buildFilename(combo);
    const filePath = join(questionsDir, filename);

    await mkdir(questionsDir, { recursive: true });
    await writeFile(filePath, `${JSON.stringify(questions, null, 4)}\n`, 'utf-8');

    console.log(`  saved: questions/${filename}`);
  } else {
    console.log(`  ok: ${questions.length} topics`);
  }

  return questions;
}

async function main(): Promise<void> {
  const combos = buildCombos(queryParamSets);

  console.log(`Running ${combos.length} request(s) against ${BASE_URL}\n`);

  for (const combo of combos) {
    await runRequest(combo);
  }

  console.log('\nDone.');
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
