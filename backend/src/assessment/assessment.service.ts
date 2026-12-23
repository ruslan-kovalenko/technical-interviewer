import { Injectable, NotFoundException } from '@nestjs/common';
import { Assessment, User } from '@prisma/client';
import { readFile } from 'fs/promises';
import { join } from 'path';
import { AssessmentSession, QuestionTopic } from '../types/QuestionTypes';
import { AssessmentDto } from '../types/UserTypes';
import { PrismaService } from 'src/prisma/prisma.service';

@Injectable()
export class AssessmentService {
  private readonly assessmentQuestions = new Map<number, AssessmentSession>();

  constructor(private readonly prisma: PrismaService) {}

  async startedAssessment(userId: number): Promise<Assessment | null> {
    return await this.prisma.assessment.findFirst({
      where: {
        userId,
        status: 'started'
      },
      orderBy: {
        createdAt: 'desc'
      }
    })
  }

  async latestAssessment(userId: number): Promise<Assessment | null> {
    return await this.prisma.assessment.findFirst({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getAssessmentById(assessmentId: number): Promise<Assessment | null> {
    return this.prisma.assessment.findFirst({ where: { id: assessmentId }});
  }

  async createAssessment(userId: number, data: AssessmentDto): Promise<Assessment> {
    const { competence, level, framework } = data;

    const assessment = await this.prisma.assessment.create({
      data: {
        userId,
        frontendFramework: framework,
        level,
        scope: competence,
      },
    });

    const questions = await this.loadQuestionsFromFile(assessment);
    this.assessmentQuestions.set(assessment.id, { questions });

    return assessment;
  }

  async getUser(email: string): Promise<User | null> {
    return this.prisma.user.findFirst({ where: { email } });
  }

  getSession(assessmentId: number): AssessmentSession | undefined {
    return this.assessmentQuestions.get(assessmentId);
  }

  async getQuestions(assessmentId: number): Promise<QuestionTopic[]> {
    const session = this.assessmentQuestions.get(assessmentId);

    if (session) {
      return session.questions;
    }

    const assessment = await this.getAssessmentById(assessmentId);

    if (!assessment) {
      throw new NotFoundException('Assessment with such ID not found');
    }

    const questions = await this.loadQuestionsFromFile(assessment);
    this.assessmentQuestions.set(assessmentId, { questions });

    return questions;
  }

  async loadQuestionsFromFile(assessment: Assessment): Promise<QuestionTopic[]> {
    const { level, scope } = assessment;
    const framework = assessment.frontendFramework
      ? `.${assessment.frontendFramework.toLowerCase()}`
      : '';
    const filename = `${level.toLowerCase()}.${scope.toLowerCase()}${framework}.json`;

    try {
      const filePath = join(process.cwd(), 'questions', filename);
      const raw = await readFile(filePath, 'utf-8');

      return JSON.parse(raw) as QuestionTopic[];
    } catch (e) {
      if ((e as NodeJS.ErrnoException).code === 'ENOENT') {
        throw new NotFoundException(`Questions file not found: ${filename}`);
      }

      throw e;
    }
  }
  
  async setFinished(assessmentId: number): Promise<void> {
    await this.prisma.assessment.update({
      where: {
        id: assessmentId
      },
      data: {
        status: 'finished'
      },
    })
  }
}
