// Courses API Resource

import { RequestClient } from '../../utils/request';
import { Course, User, Enrollment, ActivityStreamItem } from '../types';
import { PaginationParams } from '../../utils/pagination';

export class Courses {
  constructor(private requestClient: RequestClient) {}

  /**
   * List courses
   */
  async list(params?: {
    with_enrollments?: boolean;
    enrollment_type?: string[];
    enrollment_workflow_state?: string[];
    published?: boolean;
    completed?: boolean;
    blueprint?: boolean;
    blueprint_associated?: boolean;
    public?: boolean;
    by_teachers?: number[];
    by_subaccounts?: number[];
    hide_enrollmentless_courses?: boolean;
    state?: string[];
    enrollment_term_id?: number;
    search_term?: string;
    include?: string[];
    sort?: string;
    order?: 'asc' | 'desc';
    search_by?: 'course' | 'teacher';
    starts_before?: string;
    ends_after?: string;
    homeroom?: boolean;
  } & PaginationParams): Promise<Course[]> {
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
    const response = await this.requestClient.get<Course[]>(`/courses${query}`);
    return response.data;
  }

  /**
   * Get a single course
   */
  async get(courseId: string | number, params?: { include?: string[] }): Promise<Course> {
    const queryParams: string[] = [];
    if (params?.include) {
      params.include.forEach((inc) => queryParams.push(`include[]=${inc}`));
    }
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<Course>(`/courses/${courseId}${query}`);
    return response.data;
  }

  /**
   * Create a course
   */
  async create(course: {
    account_id: number;
    name: string;
    course_code?: string;
    start_at?: string;
    end_at?: string;
    license?: string;
    is_public?: boolean;
    is_public_to_auth_users?: boolean;
    public_syllabus?: boolean;
    public_syllabus_to_auth?: boolean;
    public_description?: string;
    allow_student_wiki_edits?: boolean;
    allow_wiki_comments?: boolean;
    allow_student_forum_attachments?: boolean;
    open_enrollment?: boolean;
    self_enrollment?: boolean;
    restrict_enrollments_to_course_dates?: boolean;
    course_format?: string;
    apply_assignment_group_weights?: boolean;
    calendar?: { ics?: string };
    time_zone?: string;
    offer?: boolean;
    enroll_me?: boolean;
    default_view?: string;
    syllabus_body?: string;
    grading_standard_id?: number;
    grade_passback_setting?: string;
    homeroom_course?: boolean;
    course_color?: string;
    friendly_name?: string;
    enable_pace_plans?: boolean;
  }): Promise<Course> {
    const response = await this.requestClient.post<Course>('/courses', { course });
    return response.data;
  }

  /**
   * Update a course
   */
  async update(
    courseId: string | number,
    course: Partial<Course>
  ): Promise<Course> {
    const response = await this.requestClient.put<Course>(`/courses/${courseId}`, { course });
    return response.data;
  }

  /**
   * Delete a course
   */
  async delete(courseId: string | number, event?: 'delete' | 'conclude'): Promise<Course> {
    const query = event ? `?event=${event}` : '';
    const response = await this.requestClient.delete<Course>(`/courses/${courseId}${query}`);
    return response.data;
  }

  /**
   * Get course settings
   */
  async getSettings(courseId: string | number): Promise<any> {
    const response = await this.requestClient.get<any>(`/courses/${courseId}/settings`);
    return response.data;
  }

  /**
   * Update course settings
   */
  async updateSettings(courseId: string | number, settings: any): Promise<any> {
    const response = await this.requestClient.put<any>(`/courses/${courseId}/settings`, settings);
    return response.data;
  }

  /**
   * Get course students
   */
  async getStudents(courseId: string | number, params?: PaginationParams): Promise<User[]> {
    const queryParams: string[] = [];
    if (params?.per_page) queryParams.push(`per_page=${params.per_page}`);
    if (params?.page) queryParams.push(`page=${params.page}`);
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<User[]>(`/courses/${courseId}/students${query}`);
    return response.data;
  }

  /**
   * Get course users
   */
  async getUsers(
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
   * Get course user by ID
   */
  async getUser(courseId: string | number, userId: string | number): Promise<User> {
    const response = await this.requestClient.get<User>(`/courses/${courseId}/users/${userId}`);
    return response.data;
  }

  /**
   * Get course activity stream
   */
  async getActivityStream(courseId: string | number): Promise<ActivityStreamItem[]> {
    const response = await this.requestClient.get<ActivityStreamItem[]>(
      `/courses/${courseId}/activity_stream`
    );
    return response.data;
  }

  /**
   * Get course activity stream summary
   */
  async getActivityStreamSummary(courseId: string | number): Promise<ActivityStreamItem[]> {
    const response = await this.requestClient.get<ActivityStreamItem[]>(
      `/courses/${courseId}/activity_stream/summary`
    );
    return response.data;
  }
}

