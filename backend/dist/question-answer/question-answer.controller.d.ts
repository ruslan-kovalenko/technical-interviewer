import { AiEvaluatorService } from './ai-evaluator.service';
import { QuestionAnswerService } from './question-answer.service';
export declare class QuestionAnswerController {
    private questionAnswerService;
    private aiEvaluatorService;
    constructor(questionAnswerService: QuestionAnswerService, aiEvaluatorService: AiEvaluatorService);
    getQuestion(assessmentId: string): Promise<import("../types/QuestionTypes").InterviewQuestion>;
    provideAnswer(body: unknown): Promise<import("../types/QuestionTypes").InterviewQuestion>;
}
