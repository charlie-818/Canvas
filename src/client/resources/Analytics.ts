// Analytics API Resource

import { RequestClient } from '../../utils/request';
import {
  CourseParticipationData,
  UserParticipationData,
  CourseAssignmentData,
  UserAssignmentData,
  CourseStudentSummary,
  UserCommunicationData,
  DepartmentParticipationData,
  DepartmentGradeData,
  DepartmentStatistics,
} from '../types/responses';

export class Analytics {
  constructor(private requestClient: RequestClient) {}

  /**
   * Get course-level participation data
   */
  async getCourseParticipation(courseId: string | number): Promise<CourseParticipationData[]> {
    const response = await this.requestClient.get<CourseParticipationData[]>(
      `/courses/${courseId}/analytics/activity`
    );
    return response.data;
  }

  /**
   * Get course-level assignment data
   */
  async getCourseAssignments(
    courseId: string | number,
    params?: { async?: boolean }
  ): Promise<{ assignments?: CourseAssignmentData[]; progress_url?: string }> {
    const query = params?.async ? '?async=true' : '';
    const response = await this.requestClient.get<{
      assignments?: CourseAssignmentData[];
      progress_url?: string;
    }>(`/courses/${courseId}/analytics/assignments${query}`);
    return response.data;
  }

  /**
   * Get course-level student summary data
   */
  async getCourseStudentSummary(courseId: string | number): Promise<CourseStudentSummary[]> {
    const response = await this.requestClient.get<CourseStudentSummary[]>(
      `/courses/${courseId}/analytics/student_summaries`
    );
    return response.data;
  }

  /**
   * Get user-in-a-course-level participation data
   */
  async getUserParticipation(
    courseId: string | number,
    studentId: string | number
  ): Promise<UserParticipationData> {
    const response = await this.requestClient.get<UserParticipationData>(
      `/courses/${courseId}/analytics/users/${studentId}/activity`
    );
    return response.data;
  }

  /**
   * Get user-in-a-course-level assignment data
   */
  async getUserAssignments(
    courseId: string | number,
    studentId: string | number
  ): Promise<UserAssignmentData[]> {
    const response = await this.requestClient.get<UserAssignmentData[]>(
      `/courses/${courseId}/analytics/users/${studentId}/assignments`
    );
    return response.data;
  }

  /**
   * Get user-in-a-course-level communication data
   */
  async getUserCommunication(
    courseId: string | number,
    studentId: string | number
  ): Promise<UserCommunicationData> {
    const response = await this.requestClient.get<UserCommunicationData>(
      `/courses/${courseId}/analytics/users/${studentId}/communication`
    );
    return response.data;
  }

  /**
   * Get department-level participation data (current)
   */
  async getDepartmentParticipationCurrent(
    accountId: string | number
  ): Promise<DepartmentParticipationData> {
    const response = await this.requestClient.get<DepartmentParticipationData>(
      `/accounts/${accountId}/analytics/current/activity`
    );
    return response.data;
  }

  /**
   * Get department-level participation data (completed)
   */
  async getDepartmentParticipationCompleted(
    accountId: string | number
  ): Promise<DepartmentParticipationData> {
    const response = await this.requestClient.get<DepartmentParticipationData>(
      `/accounts/${accountId}/analytics/completed/activity`
    );
    return response.data;
  }

  /**
   * Get department-level participation data (by term)
   */
  async getDepartmentParticipationByTerm(
    accountId: string | number,
    termId: string | number
  ): Promise<DepartmentParticipationData> {
    const response = await this.requestClient.get<DepartmentParticipationData>(
      `/accounts/${accountId}/analytics/terms/${termId}/activity`
    );
    return response.data;
  }

  /**
   * Get department-level grade data (current)
   */
  async getDepartmentGradesCurrent(accountId: string | number): Promise<DepartmentGradeData> {
    const response = await this.requestClient.get<DepartmentGradeData>(
      `/accounts/${accountId}/analytics/current/grades`
    );
    return response.data;
  }

  /**
   * Get department-level grade data (completed)
   */
  async getDepartmentGradesCompleted(accountId: string | number): Promise<DepartmentGradeData> {
    const response = await this.requestClient.get<DepartmentGradeData>(
      `/accounts/${accountId}/analytics/completed/grades`
    );
    return response.data;
  }

  /**
   * Get department-level grade data (by term)
   */
  async getDepartmentGradesByTerm(
    accountId: string | number,
    termId: string | number
  ): Promise<DepartmentGradeData> {
    const response = await this.requestClient.get<DepartmentGradeData>(
      `/accounts/${accountId}/analytics/terms/${termId}/grades`
    );
    return response.data;
  }

  /**
   * Get department-level statistics (by term)
   */
  async getDepartmentStatisticsByTerm(
    accountId: string | number,
    termId: string | number
  ): Promise<DepartmentStatistics> {
    const response = await this.requestClient.get<DepartmentStatistics>(
      `/accounts/${accountId}/analytics/terms/${termId}/statistics`
    );
    return response.data;
  }

  /**
   * Get department-level statistics (current)
   */
  async getDepartmentStatisticsCurrent(accountId: string | number): Promise<DepartmentStatistics> {
    const response = await this.requestClient.get<DepartmentStatistics>(
      `/accounts/${accountId}/analytics/current/statistics`
    );
    return response.data;
  }

  /**
   * Get department-level statistics (completed)
   */
  async getDepartmentStatisticsCompleted(
    accountId: string | number
  ): Promise<DepartmentStatistics> {
    const response = await this.requestClient.get<DepartmentStatistics>(
      `/accounts/${accountId}/analytics/completed/statistics`
    );
    return response.data;
  }

  /**
   * Get department-level statistics by subaccount (by term)
   */
  async getDepartmentStatisticsBySubaccountByTerm(
    accountId: string | number,
    termId: string | number
  ): Promise<any> {
    const response = await this.requestClient.get<any>(
      `/accounts/${accountId}/analytics/terms/${termId}/statistics_by_subaccount`
    );
    return response.data;
  }

  /**
   * Get department-level statistics by subaccount (current)
   */
  async getDepartmentStatisticsBySubaccountCurrent(
    accountId: string | number
  ): Promise<any> {
    const response = await this.requestClient.get<any>(
      `/accounts/${accountId}/analytics/current/statistics_by_subaccount`
    );
    return response.data;
  }

  /**
   * Get department-level statistics by subaccount (completed)
   */
  async getDepartmentStatisticsBySubaccountCompleted(
    accountId: string | number
  ): Promise<any> {
    const response = await this.requestClient.get<any>(
      `/accounts/${accountId}/analytics/completed/statistics_by_subaccount`
    );
    return response.data;
  }
}

