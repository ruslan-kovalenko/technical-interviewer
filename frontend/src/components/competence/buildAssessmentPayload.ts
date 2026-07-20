import {
  Competence,
  type AssessmentPayload,
  type CompetenceFormValues,
} from '../../types/assessment';

export function buildAssessmentPayload(data: CompetenceFormValues): AssessmentPayload | null {
  if (!data.competence || !data.level) {
    return null;
  }

  if (data.competence === Competence.Backend) {
    return {
      competence: Competence.Backend,
      level: data.level,
    };
  }

  if (!data.framework) {
    return null;
  }

  return {
    competence: data.competence,
    level: data.level,
    framework: data.framework,
  };
}
