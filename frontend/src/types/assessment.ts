export const Competence = {
  Fullstack: 'Fullstack',
  Frontend: 'Frontend',
  Backend: 'Backend',
} as const;

export const Level = {
  Junior: 'Junior',
  Middle: 'Middle',
  Senior: 'Senior',
} as const;

export const Framework = {
  React: 'React',
  Vue: 'Vue',
  Angular: 'Angular',
} as const;

export type Competence = (typeof Competence)[keyof typeof Competence];
export type Level = (typeof Level)[keyof typeof Level];
export type Framework = (typeof Framework)[keyof typeof Framework];

export type CompetenceFormValues = {
  competence: Competence | '';
  level: Level | '';
  framework: Framework | '';
};

export type AssessmentPayload =
  | {
      competence: typeof Competence.Backend;
      level: Level;
    }
  | {
      competence: typeof Competence.Fullstack | typeof Competence.Frontend;
      level: Level;
      framework: Framework;
    };

export type ListboxOption<T extends string> = {
  value: T;
  label: string;
};

export type AssessmentStatus = 'started' | 'finished';

export type Assessment = {
  id: number;
  userId: number;
  createdAt: string;
  status: AssessmentStatus;
  scope: Competence;
  level: Level;
  frontendFramework: Framework | null;
};

