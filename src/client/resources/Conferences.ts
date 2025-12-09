// Conferences API Resource

import { RequestClient } from '../../utils/request';
import { Conference } from '../types';
import { PaginationParams } from '../../utils/pagination';

export class Conferences {
  constructor(private requestClient: RequestClient) {}

  /**
   * List conferences
   */
  async list(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    params?: PaginationParams
  ): Promise<Conference[]> {
    const queryParams: string[] = [];
    if (params?.per_page) queryParams.push(`per_page=${params.per_page}`);
    if (params?.page) queryParams.push(`page=${params.page}`);
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<Conference[]>(
      `/${contextType}/${contextId}/conferences${query}`
    );
    return response.data;
  }

  /**
   * Create conference
   */
  async create(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    conference: Partial<Conference>
  ): Promise<Conference> {
    const response = await this.requestClient.post<Conference>(
      `/${contextType}/${contextId}/conferences`,
      { conference }
    );
    return response.data;
  }

  /**
   * Update conference
   */
  async update(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    conferenceId: string | number,
    conference: Partial<Conference>
  ): Promise<Conference> {
    const response = await this.requestClient.put<Conference>(
      `/${contextType}/${contextId}/conferences/${conferenceId}`,
      { conference }
    );
    return response.data;
  }

  /**
   * Delete conference
   */
  async delete(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    conferenceId: string | number
  ): Promise<Conference> {
    const response = await this.requestClient.delete<Conference>(
      `/${contextType}/${contextId}/conferences/${conferenceId}`
    );
    return response.data;
  }

  /**
   * Record conference
   */
  async record(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    conferenceId: string | number
  ): Promise<Conference> {
    const response = await this.requestClient.post<Conference>(
      `/${contextType}/${contextId}/conferences/${conferenceId}/recording`
    );
    return response.data;
  }
}

