import {
  Competence,
  Framework,
  Level,
  type ListboxOption,
} from '../../types/assessment';

export const COMPETENCE_OPTIONS: readonly ListboxOption<Competence>[] = [
  { value: Competence.Fullstack, label: 'Fullstack' },
  { value: Competence.Frontend, label: 'Frontend' },
  { value: Competence.Backend, label: 'Backend' },
];

export const LEVEL_OPTIONS: readonly ListboxOption<Level>[] = [
  { value: Level.Junior, label: 'Junior' },
  { value: Level.Middle, label: 'Middle' },
  { value: Level.Senior, label: 'Senior' },
];

export const FRAMEWORK_OPTIONS: readonly ListboxOption<Framework>[] = [
  { value: Framework.React, label: 'React' },
  { value: Framework.Vue, label: 'Vue' },
  { value: Framework.Angular, label: 'Angular' },
];
