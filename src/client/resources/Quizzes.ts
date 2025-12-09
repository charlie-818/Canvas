// Quizzes API Resource

import { RequestClient } from '../../utils/request';
import { Quiz, QuizSubmission, QuizQuestion } from '../types';
import { PaginationParams } from '../../utils/pagination';

export class Quizzes {
  constructor(private requestClient: RequestClient) {}

  /**
   * List quizzes
   */
  async list(
    courseId: string | number,
    params?: {
      search_term?: string;
    } & PaginationParams
  ): Promise<Quiz[]> {
    const queryParams: string[] = [];
    if (params?.search_term) queryParams.push(`search_term=${encodeURIComponent(params.search_term)}`);
    if (params?.per_page) queryParams.push(`per_page=${params.per_page}`);
    if (params?.page) queryParams.push(`page=${params.page}`);
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<Quiz[]>(`/courses/${courseId}/quizzes${query}`);
    return response.data;
  }

  /**
   * Get single quiz
   */
  async get(quizId: string | number, courseId: string | number): Promise<Quiz> {
    const response = await this.requestClient.get<Quiz>(`/courses/${courseId}/quizzes/${quizId}`);
    return response.data;
  }

  /**
   * Create quiz
   */
  async create(courseId: string | number, quiz: Partial<Quiz>): Promise<Quiz> {
    const response = await this.requestClient.post<Quiz>(`/courses/${courseId}/quizzes`, { quiz });
    return response.data;
  }

  /**
   * Edit quiz
   */
  async update(
    courseId: string | number,
    quizId: string | number,
    quiz: Partial<Quiz>
  ): Promise<Quiz> {
    const response = await this.requestClient.put<Quiz>(
      `/courses/${courseId}/quizzes/${quizId}`,
      { quiz }
    );
    return response.data;
  }

  /**
   * Delete quiz
   */
  async delete(courseId: string | number, quizId: string | number): Promise<Quiz> {
    const response = await this.requestClient.delete<Quiz>(
      `/courses/${courseId}/quizzes/${quizId}`
    );
    return response.data;
  }

  /**
   * Reorder quiz questions
   */
  async reorderQuestions(
    courseId: string | number,
    quizId: string | number,
    order: number[]
  ): Promise<void> {
    await this.requestClient.post<void>(
      `/courses/${courseId}/quizzes/${quizId}/reorder`,
      { order }
    );
  }

  /**
   * Get quiz submission
   */
  async getSubmission(
    courseId: string | number,
    quizId: string | number,
    submissionId: string | number,
    params?: { include?: string[] }
  ): Promise<QuizSubmission> {
    const queryParams: string[] = [];
    if (params?.include) {
      params.include.forEach((inc) => queryParams.push(`include[]=${inc}`));
    }
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<QuizSubmission>(
      `/courses/${courseId}/quizzes/${quizId}/submissions/${submissionId}${query}`
    );
    return response.data;
  }

  /**
   * Create quiz submission
   */
  async createSubmission(
    courseId: string | number,
    quizId: string | number,
    submission: {
      access_code?: string;
      preview?: boolean;
    }
  ): Promise<QuizSubmission> {
    const response = await this.requestClient.post<QuizSubmission>(
      `/courses/${courseId}/quizzes/${quizId}/submissions`,
      { quiz_submission: submission }
    );
    return response.data;
  }

  /**
   * Update student question scores
   */
  async updateQuestionScores(
    courseId: string | number,
    quizId: string | number,
    submissionId: string | number,
    questions: Array<{
      id: number;
      score?: number;
    }>
  ): Promise<QuizSubmission> {
    const response = await this.requestClient.put<QuizSubmission>(
      `/courses/${courseId}/quizzes/${quizId}/submissions/${submissionId}`,
      { quiz_submission: { questions } }
    );
    return response.data;
  }

  /**
   * Complete quiz submission
   */
  async completeSubmission(
    courseId: string | number,
    quizId: string | number,
    submissionId: string | number,
    attempt: number,
    validation_token: string,
    access_code?: string
  ): Promise<QuizSubmission> {
    const body: any = {
      attempt,
      validation_token,
    };
    if (access_code) body.access_code = access_code;
    const response = await this.requestClient.post<QuizSubmission>(
      `/courses/${courseId}/quizzes/${quizId}/submissions/${submissionId}/complete`,
      body
    );
    return response.data;
  }

  /**
   * Get all quiz submissions
   */
  async getAllSubmissions(
    courseId: string | number,
    quizId: string | number,
    params?: {
      include?: string[];
      student_ids?: number[];
    } & PaginationParams
  ): Promise<QuizSubmission[]> {
    const queryParams: string[] = [];
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          if (Array.isArray(value)) {
            value.forEach((v) => queryParams.push(`${key}[]=${encodeURIComponent(String(v))}`));
          } else {
            queryParams.push(`${key}=${encodeURIComponent(String(value))}`);
          }
        }
      });
    }
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<QuizSubmission[]>(
      `/courses/${courseId}/quizzes/${quizId}/submissions${query}`
    );
    return response.data;
  }

  /**
   * Get quiz submission questions
   */
  async getSubmissionQuestions(
    courseId: string | number,
    quizId: string | number,
    submissionId: string | number
  ): Promise<QuizQuestion[]> {
    const response = await this.requestClient.get<QuizQuestion[]>(
      `/courses/${courseId}/quizzes/${quizId}/submissions/${submissionId}/questions`
    );
    return response.data;
  }

  /**
   * Set extensions for student quiz submissions
   */
  async setExtensions(
    courseId: string | number,
    quizId: string | number,
    extensions: Array<{
      user_id: number;
      extra_attempts?: number;
      extra_time?: number;
      manually_unlocked?: boolean;
      extend_from_now?: number;
      extend_from_end_at?: number;
    }>
  ): Promise<any> {
    const response = await this.requestClient.post<any>(
      `/courses/${courseId}/quizzes/${quizId}/extensions`,
      { quiz_extensions: extensions }
    );
    return response.data;
  }
}

