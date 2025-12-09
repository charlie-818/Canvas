// Submissions API Resource

import { RequestClient } from '../../utils/request';
import { Submission, SubmissionComment } from '../types';
import { PaginationParams } from '../../utils/pagination';

export class Submissions {
  constructor(private requestClient: RequestClient) {}

  /**
   * List assignment submissions
   */
  async list(
    courseId: string | number,
    assignmentId: string | number,
    params?: {
      student_ids?: number[];
      grouped?: boolean;
      include?: string[];
    } & PaginationParams
  ): Promise<Submission[]> {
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
    const response = await this.requestClient.get<Submission[]>(
      `/courses/${courseId}/assignments/${assignmentId}/submissions${query}`
    );
    return response.data;
  }

  /**
   * List submissions for multiple assignments
   */
  async listForMultiple(
    courseId: string | number,
    params?: {
      student_ids?: number[];
      assignment_ids?: number[];
      grouped?: boolean;
      include?: string[];
      submitted_since?: string;
      graded_since?: string;
    } & PaginationParams
  ): Promise<Submission[]> {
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
    const response = await this.requestClient.get<Submission[]>(
      `/courses/${courseId}/students/submissions${query}`
    );
    return response.data;
  }

  /**
   * Get single submission
   */
  async get(
    courseId: string | number,
    assignmentId: string | number,
    userId: string | number,
    params?: { include?: string[] }
  ): Promise<Submission> {
    const queryParams: string[] = [];
    if (params?.include) {
      params.include.forEach((inc) => queryParams.push(`include[]=${inc}`));
    }
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<Submission>(
      `/courses/${courseId}/assignments/${assignmentId}/submissions/${userId}${query}`
    );
    return response.data;
  }

  /**
   * Create/submit assignment
   */
  async submit(
    courseId: string | number,
    assignmentId: string | number,
    submission: {
      submission_type: string;
      body?: string;
      url?: string;
      file_ids?: number[];
      media_comment_id?: string;
      media_comment_type?: string;
      comment?: string;
    }
  ): Promise<Submission> {
    const response = await this.requestClient.post<Submission>(
      `/courses/${courseId}/assignments/${assignmentId}/submissions`,
      { submission }
    );
    return response.data;
  }

  /**
   * Edit submission
   */
  async update(
    courseId: string | number,
    assignmentId: string | number,
    userId: string | number,
    submission: Partial<Submission>
  ): Promise<Submission> {
    const response = await this.requestClient.put<Submission>(
      `/courses/${courseId}/assignments/${assignmentId}/submissions/${userId}`,
      { submission }
    );
    return response.data;
  }

  /**
   * Upload file for submission
   */
  async uploadFile(
    courseId: string | number,
    assignmentId: string | number,
    file: any
  ): Promise<any> {
    const response = await this.requestClient.post<any>(
      `/courses/${courseId}/assignments/${assignmentId}/submissions/self/files`,
      file
    );
    return response.data;
  }

  /**
   * Get submission history
   */
  async getHistory(
    courseId: string | number,
    assignmentId: string | number,
    userId: string | number
  ): Promise<Submission[]> {
    const response = await this.requestClient.get<Submission[]>(
      `/courses/${courseId}/assignments/${assignmentId}/submissions/${userId}/history`
    );
    return response.data;
  }

  /**
   * Get submission comments
   */
  async getComments(
    courseId: string | number,
    assignmentId: string | number,
    userId: string | number
  ): Promise<SubmissionComment[]> {
    const response = await this.requestClient.get<SubmissionComment[]>(
      `/courses/${courseId}/assignments/${assignmentId}/submissions/${userId}/comments`
    );
    return response.data;
  }

  /**
   * Add submission comment
   */
  async addComment(
    courseId: string | number,
    assignmentId: string | number,
    userId: string | number,
    comment: {
      text_comment?: string;
      group_comment?: boolean;
      media_comment_id?: string;
      media_comment_type?: string;
      file_ids?: number[];
    }
  ): Promise<SubmissionComment> {
    const response = await this.requestClient.post<SubmissionComment>(
      `/courses/${courseId}/assignments/${assignmentId}/submissions/${userId}/comments`,
      { comment }
    );
    return response.data;
  }

  /**
   * Delete submission comment
   */
  async deleteComment(
    courseId: string | number,
    assignmentId: string | number,
    userId: string | number,
    commentId: string | number
  ): Promise<void> {
    await this.requestClient.delete<void>(
      `/courses/${courseId}/assignments/${assignmentId}/submissions/${userId}/comments/${commentId}`
    );
  }

  /**
   * Mark submission as read
   */
  async markAsRead(
    courseId: string | number,
    assignmentId: string | number,
    userId: string | number
  ): Promise<void> {
    await this.requestClient.put<void>(
      `/courses/${courseId}/assignments/${assignmentId}/submissions/${userId}/read`
    );
  }

  /**
   * Get rubric assessments
   */
  async getRubricAssessments(
    courseId: string | number,
    assignmentId: string | number,
    userId: string | number
  ): Promise<any[]> {
    const response = await this.requestClient.get<any[]>(
      `/courses/${courseId}/assignments/${assignmentId}/submissions/${userId}/rubric_assessment`
    );
    return response.data;
  }
}

