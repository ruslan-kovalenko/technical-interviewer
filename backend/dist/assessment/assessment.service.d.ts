import { Assessment, User } from '@prisma/client';
import { AssessmentSession, QuestionTopic } from '../types/QuestionTypes';
import { AssessmentDto } from '../types/UserTypes';
import { PrismaService } from "../prisma/prisma.service";
export declare class AssessmentService {
    private readonly prisma;
    private readonly assessmentQuestions;
    constructor(prisma: PrismaService);
    getAssessmentById(assessmentId: number): Promise<Assessment | null>;
    createAssessment(userId: number, data: AssessmentDto): Promise<Assessment>;
    getUser(email: string): Promise<User | null>;
    getSession(assessmentId: number): AssessmentSession | undefined;
    getQuestions(assessmentId: number): Promise<QuestionTopic[]>;
    private loadQuestionsFromFile;
}
