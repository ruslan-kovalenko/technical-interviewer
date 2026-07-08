import { AssessmentService } from '../assessment/assessment.service';
import { InterviewQuestion, QuestionTopic } from '../types/QuestionTypes';
import { PrismaService } from "../prisma/prisma.service";
import { Score } from '@prisma/client';
export declare class QuestionAnswerService {
    private readonly assessmentService;
    private readonly prisma;
    constructor(assessmentService: AssessmentService, prisma: PrismaService);
    getQuestionWrapper(assessmentId: number, score: number | null): Promise<InterviewQuestion>;
    getQuestions(assessmentId: number): Promise<QuestionTopic[]>;
    isQuestionValid(assessmentId: number, topic: string, question: string, questionIndex: number): Promise<boolean>;
    getQuestion(assessmentId: number, questions: QuestionTopic[], score: number | null): Promise<InterviewQuestion>;
    saveScore(topic: string, score: number, assessmentId: number, questionIndex: number): Promise<Score>;
}
