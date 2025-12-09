// Collaborations API Resource

import { RequestClient } from '../../utils/request';
import { Collaboration, User } from '../types';
import { PaginationParams } from '../../utils/pagination';

export class Collaborations {
  constructor(private requestClient: RequestClient) {}

  /**
   * List collaborations
   */
  async list(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    params?: PaginationParams
  ): Promise<Collaboration[]> {
    const queryParams: string[] = [];
    if (params?.per_page) queryParams.push(`per_page=${params.per_page}`);
    if (params?.page) queryParams.push(`page=${params.page}`);
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<Collaboration[]>(
      `/${contextType}/${contextId}/collaborations${query}`
    );
    return response.data;
  }

  /**
   * List members of collaboration
   */
  async listMembers(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    collaborationId: string | number,
    params?: PaginationParams
  ): Promise<User[]> {
    const queryParams: string[] = [];
    if (params?.per_page) queryParams.push(`per_page=${params.per_page}`);
    if (params?.page) queryParams.push(`page=${params.page}`);
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<User[]>(
      `/${contextType}/${contextId}/collaborations/${collaborationId}/members${query}`
    );
    return response.data;
  }

  /**
   * Create collaboration
   */
  async create(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    collaboration: {
      collaboration_type: string;
      document_id?: string;
      user_id?: number;
      url?: string;
    }
  ): Promise<Collaboration> {
    const response = await this.requestClient.post<Collaboration>(
      `/${contextType}/${contextId}/collaborations`,
      { collaboration }
    );
    return response.data;
  }

  /**
   * Update collaboration
   */
  async update(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    collaborationId: string | number,
    collaboration: Partial<Collaboration>
  ): Promise<Collaboration> {
    const response = await this.requestClient.put<Collaboration>(
      `/${contextType}/${contextId}/collaborations/${collaborationId}`,
      { collaboration }
    );
    return response.data;
  }

  /**
   * Delete collaboration
   */
  async delete(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    collaborationId: string | number
  ): Promise<Collaboration> {
    const response = await this.requestClient.delete<Collaboration>(
      `/${contextType}/${contextId}/collaborations/${collaborationId}`
    );
    return response.data;
  }
}

