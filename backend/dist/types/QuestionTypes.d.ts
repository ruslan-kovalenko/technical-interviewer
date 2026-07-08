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
