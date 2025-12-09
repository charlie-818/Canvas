// Groups API Resource

import { RequestClient } from '../../utils/request';
import { Group, User, Course } from '../types';
import { PaginationParams } from '../../utils/pagination';

export interface GroupMembership {
  id: number;
  group_id: number;
  user_id: number;
  workflow_state: string;
  moderator?: boolean;
  just_created?: boolean;
  sis_import_id?: number;
  created_at?: string;
}

export class Groups {
  constructor(private requestClient: RequestClient) {}

  /**
   * List groups
   */
  async list(
    contextType: 'courses' | 'users' | 'accounts',
    contextId: string | number,
    params?: {
      include?: string[];
      filter?: string[];
      exclude_inactive?: boolean;
      search_term?: string;
    } & PaginationParams
  ): Promise<Group[]> {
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
    const response = await this.requestClient.get<Group[]>(
      `/${contextType}/${contextId}/groups${query}`
    );
    return response.data;
  }

  /**
   * Get single group
   */
  async get(groupId: string | number, params?: { include?: string[] }): Promise<Group> {
    const queryParams: string[] = [];
    if (params?.include) {
      params.include.forEach((inc) => queryParams.push(`include[]=${inc}`));
    }
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<Group>(`/groups/${groupId}${query}`);
    return response.data;
  }

  /**
   * Create group
   */
  async create(
    contextType: 'courses' | 'accounts',
    contextId: string | number,
    group: {
      name: string;
      description?: string;
      is_public?: boolean;
      join_level?: 'parent_context_auto_join' | 'parent_context_request' | 'invitation_only';
      storage_quota_mb?: number;
      sis_group_id?: string;
    }
  ): Promise<Group> {
    const response = await this.requestClient.post<Group>(
      `/${contextType}/${contextId}/groups`,
      { group }
    );
    return response.data;
  }

  /**
   * Update group
   */
  async update(groupId: string | number, group: Partial<Group>): Promise<Group> {
    const response = await this.requestClient.put<Group>(`/groups/${groupId}`, { group });
    return response.data;
  }

  /**
   * Delete group
   */
  async delete(groupId: string | number): Promise<Group> {
    const response = await this.requestClient.delete<Group>(`/groups/${groupId}`);
    return response.data;
  }

  /**
   * List group memberships
   */
  async listMemberships(
    groupId: string | number,
    params?: {
      filter_states?: string[];
    } & PaginationParams
  ): Promise<GroupMembership[]> {
    const queryParams: string[] = [];
    if (params?.filter_states) {
      params.filter_states.forEach((state) => queryParams.push(`filter_states[]=${state}`));
    }
    if (params?.per_page) queryParams.push(`per_page=${params.per_page}`);
    if (params?.page) queryParams.push(`page=${params.page}`);
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<GroupMembership[]>(
      `/groups/${groupId}/memberships${query}`
    );
    return response.data;
  }

  /**
   * Create group membership
   */
  async createMembership(
    groupId: string | number,
    userId: number
  ): Promise<GroupMembership> {
    const response = await this.requestClient.post<GroupMembership>(
      `/groups/${groupId}/memberships`,
      { user_id: userId }
    );
    return response.data;
  }

  /**
   * Update group membership
   */
  async updateMembership(
    groupId: string | number,
    membershipId: string | number,
    updates: { moderator?: boolean }
  ): Promise<GroupMembership> {
    const response = await this.requestClient.put<GroupMembership>(
      `/groups/${groupId}/memberships/${membershipId}`,
      updates
    );
    return response.data;
  }

  /**
   * Delete group membership
   */
  async deleteMembership(
    groupId: string | number,
    membershipId: string | number
  ): Promise<GroupMembership> {
    const response = await this.requestClient.delete<GroupMembership>(
      `/groups/${groupId}/memberships/${membershipId}`
    );
    return response.data;
  }

  /**
   * List group users
   */
  async listUsers(
    groupId: string | number,
    params?: {
      search_term?: string;
      include?: string[];
    } & PaginationParams
  ): Promise<User[]> {
    const queryParams: string[] = [];
    if (params?.search_term) queryParams.push(`search_term=${encodeURIComponent(params.search_term)}`);
    if (params?.include) {
      params.include.forEach((inc) => queryParams.push(`include[]=${inc}`));
    }
    if (params?.per_page) queryParams.push(`per_page=${params.per_page}`);
    if (params?.page) queryParams.push(`page=${params.page}`);
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<User[]>(`/groups/${groupId}/users${query}`);
    return response.data;
  }

  /**
   * List group's courses
   */
  async listCourses(groupId: string | number): Promise<Course[]> {
    const response = await this.requestClient.get<Course[]>(`/groups/${groupId}/courses`);
    return response.data;
  }
}

