// Appointment Groups API Resource

import { RequestClient } from '../../utils/request';
import { AppointmentGroup, User, Group } from '../types';
import { PaginationParams } from '../../utils/pagination';

export class AppointmentGroups {
  constructor(private requestClient: RequestClient) {}

  /**
   * List appointment groups
   */
  async list(params?: {
    scope?: string;
    context_codes?: string[];
    include?: string[];
    include_past_appointments?: boolean;
  } & PaginationParams): Promise<AppointmentGroup[]> {
    const queryParams: string[] = [];
    if (params) {
      if (params.scope) queryParams.push(`scope=${encodeURIComponent(params.scope)}`);
      if (params.context_codes) {
        params.context_codes.forEach((code) => queryParams.push(`context_codes[]=${encodeURIComponent(code)}`));
      }
      if (params.include) {
        params.include.forEach((inc) => queryParams.push(`include[]=${inc}`));
      }
      if (params.include_past_appointments !== undefined) {
        queryParams.push(`include_past_appointments=${params.include_past_appointments}`);
      }
      if (params.per_page) queryParams.push(`per_page=${params.per_page}`);
      if (params.page) queryParams.push(`page=${params.page}`);
    }
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<AppointmentGroup[]>(`/appointment_groups${query}`);
    return response.data;
  }

  /**
   * Create appointment group
   */
  async create(appointmentGroup: {
    context_codes: string[];
    sub_context_codes?: string[];
    title?: string;
    description?: string;
    location_name?: string;
    location_address?: string;
    publish?: boolean;
    participants_per_appointment?: number;
    min_appointments_per_participant?: number;
    max_appointments_per_participant?: number;
    new_appointments?: Array<{ start_at: string; end_at: string }>;
    participant_visibility?: 'private' | 'protected';
    participant_type?: 'User' | 'Group';
    allow_observer_signup?: boolean;
  }): Promise<AppointmentGroup> {
    const response = await this.requestClient.post<AppointmentGroup>(
      '/appointment_groups',
      { appointment_group: appointmentGroup }
    );
    return response.data;
  }

  /**
   * Get single appointment group
   */
  async get(
    appointmentGroupId: string | number,
    params?: { include?: string[] }
  ): Promise<AppointmentGroup> {
    const queryParams: string[] = [];
    if (params?.include) {
      params.include.forEach((inc) => queryParams.push(`include[]=${inc}`));
    }
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<AppointmentGroup>(
      `/appointment_groups/${appointmentGroupId}${query}`
    );
    return response.data;
  }

  /**
   * Update appointment group
   */
  async update(
    appointmentGroupId: string | number,
    appointmentGroup: Partial<AppointmentGroup>
  ): Promise<AppointmentGroup> {
    const response = await this.requestClient.put<AppointmentGroup>(
      `/appointment_groups/${appointmentGroupId}`,
      { appointment_group: appointmentGroup }
    );
    return response.data;
  }

  /**
   * Delete appointment group
   */
  async delete(
    appointmentGroupId: string | number,
    cancelReason?: string
  ): Promise<AppointmentGroup> {
    const query = cancelReason ? `?cancel_reason=${encodeURIComponent(cancelReason)}` : '';
    const response = await this.requestClient.delete<AppointmentGroup>(
      `/appointment_groups/${appointmentGroupId}${query}`
    );
    return response.data;
  }

  /**
   * List user participants
   */
  async listUserParticipants(
    appointmentGroupId: string | number,
    params?: {
      registration_status?: 'all' | 'registered';
    } & PaginationParams
  ): Promise<User[]> {
    const queryParams: string[] = [];
    if (params?.registration_status) {
      queryParams.push(`registration_status=${params.registration_status}`);
    }
    if (params?.per_page) queryParams.push(`per_page=${params.per_page}`);
    if (params?.page) queryParams.push(`page=${params.page}`);
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<User[]>(
      `/appointment_groups/${appointmentGroupId}/users${query}`
    );
    return response.data;
  }

  /**
   * List group participants
   */
  async listGroupParticipants(
    appointmentGroupId: string | number,
    params?: PaginationParams
  ): Promise<Group[]> {
    const queryParams: string[] = [];
    if (params?.per_page) queryParams.push(`per_page=${params.per_page}`);
    if (params?.page) queryParams.push(`page=${params.page}`);
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<Group[]>(
      `/appointment_groups/${appointmentGroupId}/groups${query}`
    );
    return response.data;
  }
}

