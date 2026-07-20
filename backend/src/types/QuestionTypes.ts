export type QuestionTopic = {
  name: string;
  children: string[];
};

export type AssessmentSession = {
  questions: QuestionTopic[];
};

export type InterviewQuestion = {
  question: string;
  topic: string;
  questionIndex: number;
};

export type TopicAverageScore = {
  topic: string;
  averageScore: number | null;
};

export type InterviewFinalResult = {
  topics: TopicAverageScore[];
};

export type FinalResultMode = 'strengths' | 'weaknesses';

export type StrengthsWeaknesses = {
  strengths: InterviewFinalResult;
  weaknesses: InterviewFinalResult;
};

export type InterviewProgress = InterviewQuestion | StrengthsWeaknesses;

export function isInterviewQuestion(
  value: InterviewProgress,
): value is InterviewQuestion {
  return 'question' in value;
}