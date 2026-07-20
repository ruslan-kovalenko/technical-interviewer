import { Injectable } from '@nestjs/common';
import { AssessmentService } from '../assessment/assessment.service';
import { FinalResultMode, InterviewFinalResult, InterviewProgress, QuestionTopic } from '../types/QuestionTypes';
import { PrismaService } from 'src/prisma/prisma.service';
import { Score } from '@prisma/client';

@Injectable()
export class QuestionAnswerService {
  constructor(
    private readonly assessmentService: AssessmentService,
    private readonly prisma: PrismaService,
  ) {}
  
  async getQuestionWrapper(assessmentId: number, score: number | null): Promise<InterviewProgress> {
    const questions = await this.assessmentService.getQuestions(assessmentId);

    return await this.getQuestion(assessmentId, questions, score);
  }

  async getQuestions(assessmentId: number): Promise<QuestionTopic[]> {
    return await this.assessmentService.getQuestions(assessmentId);
  }
  
  async isQuestionValid(assessmentId: number, topic: string, question: string, questionIndex: number): Promise<boolean> {
    const questions = await this.assessmentService.getQuestions(assessmentId);
    
    const existingTopic = questions.find((_question: QuestionTopic) => _question.name === topic);
    
    if (!existingTopic) return false;

    if (!existingTopic?.children[questionIndex]) return false;
    
    const _questionIndex = existingTopic.children.findIndex((_q: string) => _q === question);
    
    if (_questionIndex === -1) return false;
    
    return true;
  }

  async getQuestion(assessmentId: number, questions: QuestionTopic[], score: number | null): Promise<InterviewProgress> {
    const lastQuestionScored = await this.prisma.score.findFirst({
      where: { assessmentId },
      orderBy: { id: 'desc' },
    });

    if (!lastQuestionScored) {
      return {
        question: questions[0].children[0],
        topic: questions[0].name,
        questionIndex: 0,
      };
    }

    const currentTopicIndex = questions.findIndex((topic: QuestionTopic) => topic.name === lastQuestionScored.topic);
    const currentTopic = questions[currentTopicIndex];

    if (!currentTopic) {
      return { question: '', topic: '', questionIndex: 0 };
    }

    const nextQuestionIndex = lastQuestionScored.questionIndex + 1;
    const scoreToUse = score ?? lastQuestionScored.score;

    // if score of the last question is good to proceed with the more difficult questions
    // and we haven't reached the end of topic
    if (scoreToUse >= 70 && nextQuestionIndex < currentTopic.children.length) {
      return {
        question: currentTopic.children[nextQuestionIndex],
        topic: currentTopic.name,
        questionIndex: nextQuestionIndex,
      };
    }

    const nextTopic = questions[currentTopicIndex + 1];

    if (nextTopic) {
      return {
        question: nextTopic.children[0],
        topic: nextTopic.name,
        questionIndex: 0,
      };
    }

    await this.assessmentService.setFinished(assessmentId);

    return {
      strengths: await this.getFinalResult(assessmentId, 'strengths'),
      weaknesses: await this.getFinalResult(assessmentId, 'weaknesses'),
    };
  }

  async getFinalResult(
    assessmentId: number,
    mode: FinalResultMode,
  ): Promise<InterviewFinalResult> {
    const rows = await this.prisma.score.groupBy({
      by: ['topic'],
      where: {
        assessmentId,
        score: mode === 'strengths' ? { gte: 71 } : { lt: 71 },
      },
      _avg: {
        score: true,
      },
      orderBy: {
        topic: 'asc',
      },
    });

    return {
      topics: rows.map((row) => ({
        topic: row.topic,
        averageScore: Math.round(row._avg.score || 0),
      })),
    };
  }

  async saveScore(
    topic: string,
    score: number,
    assessmentId: number,
    questionIndex: number,
  ): Promise<Score> {
    return await this.prisma.score.create({
      data: {
        topic,
        assessmentId,
        score,
        questionIndex,
      },
    });
  }
}
