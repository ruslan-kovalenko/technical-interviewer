import { AssessmentService } from './assessment.service';
import { QuestionAnswerService } from "../question-answer/question-answer.service";
export declare class AssessmentController {
    private readonly assessmentService;
    private questionAnswerService;
    constructor(assessmentService: AssessmentService, questionAnswerService: QuestionAnswerService);
    createAssessment(body: unknown): Promise<import("../types/QuestionTypes").InterviewQuestion>;
}
