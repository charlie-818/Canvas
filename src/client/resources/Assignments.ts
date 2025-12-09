// Assignments API Resource

import { RequestClient } from '../../utils/request';
import { Assignment, AssignmentGroup, AssignmentExtension } from '../types';
import { PaginationParams } from '../../utils/pagination';

export class Assignments {
  constructor(private requestClient: RequestClient) {}

  /**
   * List assignments
   */
  async list(
    courseId: string | number,
    params?: {
      include?: string[];
      search_term?: string;
      override_assignment_dates?: boolean;
      needs_grading_count_by_section?: boolean;
      bucket?: string;
      assignment_ids?: number[];
      order_by?: string;
    } & PaginationParams
  ): Promise<Assignment[]> {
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
    const response = await this.requestClient.get<Assignment[]>(
      `/courses/${courseId}/assignments${query}`
    );
    return response.data;
  }

  /**
   * Get a single assignment
   */
  async get(
    courseId: string | number,
    assignmentId: string | number,
    params?: { include?: string[]; override_assignment_dates?: boolean }
  ): Promise<Assignment> {
    const queryParams: string[] = [];
    if (params?.include) {
      params.include.forEach((inc) => queryParams.push(`include[]=${inc}`));
    }
    if (params?.override_assignment_dates !== undefined) {
      queryParams.push(`override_assignment_dates=${params.override_assignment_dates}`);
    }
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<Assignment>(
      `/courses/${courseId}/assignments/${assignmentId}${query}`
    );
    return response.data;
  }

  /**
   * Create an assignment
   */
  async create(courseId: string | number, assignment: Partial<Assignment>): Promise<Assignment> {
    const response = await this.requestClient.post<Assignment>(
      `/courses/${courseId}/assignments`,
      { assignment }
    );
    return response.data;
  }

  /**
   * Edit an assignment
   */
  async update(
    courseId: string | number,
    assignmentId: string | number,
    assignment: Partial<Assignment>
  ): Promise<Assignment> {
    const response = await this.requestClient.put<Assignment>(
      `/courses/${courseId}/assignments/${assignmentId}`,
      { assignment }
    );
    return response.data;
  }

  /**
   * Delete an assignment
   */
  async delete(
    courseId: string | number,
    assignmentId: string | number
  ): Promise<Assignment> {
    const response = await this.requestClient.delete<Assignment>(
      `/courses/${courseId}/assignments/${assignmentId}`
    );
    return response.data;
  }

  /**
   * List assignment groups
   */
  async listGroups(
    courseId: string | number,
    params?: {
      include?: string[];
      assignment_ids?: number[];
      exclude_assignment_submission_types?: string[];
      override_assignment_dates?: boolean;
      grading_period_id?: number;
      scope_assignments_to_student?: boolean;
    } & PaginationParams
  ): Promise<AssignmentGroup[]> {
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
    const response = await this.requestClient.get<AssignmentGroup[]>(
      `/courses/${courseId}/assignment_groups${query}`
    );
    return response.data;
  }

  /**
   * Get an assignment group
   */
  async getGroup(
    courseId: string | number,
    assignmentGroupId: string | number,
    params?: {
      include?: string[];
      override_assignment_dates?: boolean;
      grading_period_id?: number;
    }
  ): Promise<AssignmentGroup> {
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
    const response = await this.requestClient.get<AssignmentGroup>(
      `/courses/${courseId}/assignment_groups/${assignmentGroupId}${query}`
    );
    return response.data;
  }

  /**
   * Create an assignment group
   */
  async createGroup(
    courseId: string | number,
    assignmentGroup: {
      name: string;
      group_weight?: number;
      position?: number;
      sis_source_id?: string;
      integration_data?: Record<string, any>;
      rules?: {
        drop_lowest?: number;
        drop_highest?: number;
        never_drop?: number[];
      };
    }
  ): Promise<AssignmentGroup> {
    const response = await this.requestClient.post<AssignmentGroup>(
      `/courses/${courseId}/assignment_groups`,
      { assignment_group: assignmentGroup }
    );
    return response.data;
  }

  /**
   * Edit an assignment group
   */
  async updateGroup(
    courseId: string | number,
    assignmentGroupId: string | number,
    assignmentGroup: Partial<AssignmentGroup>
  ): Promise<AssignmentGroup> {
    const response = await this.requestClient.put<AssignmentGroup>(
      `/courses/${courseId}/assignment_groups/${assignmentGroupId}`,
      { assignment_group: assignmentGroup }
    );
    return response.data;
  }

  /**
   * Delete an assignment group
   */
  async deleteGroup(
    courseId: string | number,
    assignmentGroupId: string | number,
    moveAssignmentsTo?: number
  ): Promise<AssignmentGroup> {
    const query = moveAssignmentsTo ? `?move_assignments_to=${moveAssignmentsTo}` : '';
    const response = await this.requestClient.delete<AssignmentGroup>(
      `/courses/${courseId}/assignment_groups/${assignmentGroupId}${query}`
    );
    return response.data;
  }

  /**
   * Set extensions for student assignment submissions
   */
  async setExtensions(
    courseId: string | number,
    assignmentId: string | number,
    extensions: Array<{ user_id: number; extra_attempts: number }>
  ): Promise<{ assignment_extensions: AssignmentExtension[] }> {
    const response = await this.requestClient.post<{ assignment_extensions: AssignmentExtension[] }>(
      `/courses/${courseId}/assignments/${assignmentId}/extensions`,
      { assignment_extensions: extensions }
    );
    return response.data;
  }
}

