// Users & Enrollments API Resource

import { RequestClient } from '../../utils/request';
import { User, Enrollment } from '../types';
import { PaginationParams } from '../../utils/pagination';

export class Users {
  constructor(private requestClient: RequestClient) {}

  /**
   * List users in course
   */
  async listInCourse(
    courseId: string | number,
    params?: {
      enrollment_type?: string[];
      enrollment_role?: string;
      enrollment_role_id?: number;
      enrollment_state?: string[];
      exclude_inactive?: boolean;
      include?: string[];
      user_id?: number;
      user_ids?: number[];
      enrollment_term_id?: number;
      search_term?: string;
      sort?: string;
      order?: 'asc' | 'desc';
    } & PaginationParams
  ): Promise<User[]> {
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
    const response = await this.requestClient.get<User[]>(`/courses/${courseId}/users${query}`);
    return response.data;
  }

  /**
   * List users in account
   */
  async listInAccount(
    accountId: string | number,
    params?: {
      search_term?: string;
      sort?: string;
      order?: 'asc' | 'desc';
    } & PaginationParams
  ): Promise<User[]> {
    const queryParams: string[] = [];
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.push(`${key}=${encodeURIComponent(String(value))}`);
        }
      });
    }
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<User[]>(`/accounts/${accountId}/users${query}`);
    return response.data;
  }

  /**
   * Get user details
   */
  async get(userId: string | number): Promise<User> {
    const response = await this.requestClient.get<User>(`/users/${userId}`);
    return response.data;
  }

  /**
   * Create a user
   */
  async create(user: {
    name: string;
    short_name?: string;
    sortable_name?: string;
    time_zone?: string;
    locale?: string;
    terms_of_use?: boolean;
    skip_registration?: boolean;
    user?: {
      name: string;
      short_name?: string;
      sortable_name?: string;
      time_zone?: string;
      locale?: string;
      terms_of_use?: boolean;
      skip_registration?: boolean;
    };
    pseudonym?: {
      unique_id: string;
      password?: string;
      sis_user_id?: string;
      send_confirmation?: boolean;
      force_self_registration?: boolean;
    };
    communication_channel?: {
      type: string;
      address: string;
      skip_confirmation?: boolean;
    };
  }): Promise<User> {
    const response = await this.requestClient.post<User>('/accounts/self/users', user);
    return response.data;
  }

  /**
   * Update a user
   */
  async update(userId: string | number, user: Partial<User>): Promise<User> {
    const response = await this.requestClient.put<User>(`/users/${userId}`, { user });
    return response.data;
  }

  /**
   * List enrollments
   */
  async listEnrollments(
    courseId: string | number,
    params?: {
      type?: string[];
      role?: string[];
      state?: string[];
      include?: string[];
      user_id?: number;
      user_ids?: number[];
    } & PaginationParams
  ): Promise<Enrollment[]> {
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
    const response = await this.requestClient.get<Enrollment[]>(
      `/courses/${courseId}/enrollments${query}`
    );
    return response.data;
  }

  /**
   * Get enrollment by ID
   */
  async getEnrollment(
    courseId: string | number,
    enrollmentId: string | number
  ): Promise<Enrollment> {
    const response = await this.requestClient.get<Enrollment>(
      `/courses/${courseId}/enrollments/${enrollmentId}`
    );
    return response.data;
  }

  /**
   * Create enrollment
   */
  async createEnrollment(
    courseId: string | number,
    enrollment: {
      user_id: number;
      type: string;
      role?: string;
      role_id?: number;
      enrollment_state?: string;
      limit_privileges_to_course_section?: boolean;
      notify?: boolean;
      self_enrolled?: boolean;
      associated_user_id?: number;
    }
  ): Promise<Enrollment> {
    const response = await this.requestClient.post<Enrollment>(
      `/courses/${courseId}/enrollments`,
      { enrollment }
    );
    return response.data;
  }

  /**
   * Update enrollment
   */
  async updateEnrollment(
    courseId: string | number,
    enrollmentId: string | number,
    enrollment: Partial<Enrollment>
  ): Promise<Enrollment> {
    const response = await this.requestClient.put<Enrollment>(
      `/courses/${courseId}/enrollments/${enrollmentId}`,
      { enrollment }
    );
    return response.data;
  }

  /**
   * Delete enrollment
   */
  async deleteEnrollment(
    courseId: string | number,
    enrollmentId: string | number,
    task?: 'delete' | 'inactivate' | 'conclude'
  ): Promise<Enrollment> {
    const query = task ? `?task=${task}` : '';
    const response = await this.requestClient.delete<Enrollment>(
      `/courses/${courseId}/enrollments/${enrollmentId}${query}`
    );
    return response.data;
  }

  /**
   * Conclude enrollment
   */
  async concludeEnrollment(
    courseId: string | number,
    enrollmentId: string | number
  ): Promise<Enrollment> {
    const response = await this.requestClient.delete<Enrollment>(
      `/courses/${courseId}/enrollments/${enrollmentId}?task=conclude`
    );
    return response.data;
  }

  /**
   * Deactivate enrollment
   */
  async deactivateEnrollment(
    courseId: string | number,
    enrollmentId: string | number
  ): Promise<Enrollment> {
    const response = await this.requestClient.delete<Enrollment>(
      `/courses/${courseId}/enrollments/${enrollmentId}?task=inactivate`
    );
    return response.data;
  }

  /**
   * Reactivate enrollment
   */
  async reactivateEnrollment(
    courseId: string | number,
    enrollmentId: string | number
  ): Promise<Enrollment> {
    const response = await this.requestClient.put<Enrollment>(
      `/courses/${courseId}/enrollments/${enrollmentId}/reactivate`
    );
    return response.data;
  }
}

