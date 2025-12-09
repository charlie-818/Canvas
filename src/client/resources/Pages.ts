// Pages API Resource

import { RequestClient } from '../../utils/request';
import { Page, PageRevision, User } from '../types';
import { PaginationParams } from '../../utils/pagination';

export class Pages {
  constructor(private requestClient: RequestClient) {}

  /**
   * List pages
   */
  async list(
    contextType: 'courses' | 'groups' | 'users',
    contextId: string | number,
    params?: {
      sort?: string;
      order?: 'asc' | 'desc';
      search_term?: string;
      published?: boolean;
    } & PaginationParams
  ): Promise<Page[]> {
    const queryParams: string[] = [];
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.push(`${key}=${encodeURIComponent(String(value))}`);
        }
      });
    }
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<Page[]>(
      `/${contextType}/${contextId}/pages${query}`
    );
    return response.data;
  }

  /**
   * Create page
   */
  async create(
    contextType: 'courses' | 'groups' | 'users',
    contextId: string | number,
    page: {
      wiki_page: {
        title: string;
        body?: string;
        editing_roles?: string;
        notify_of_update?: boolean;
        published?: boolean;
        front_page?: boolean;
      };
    }
  ): Promise<Page> {
    const response = await this.requestClient.post<Page>(
      `/${contextType}/${contextId}/pages`,
      page
    );
    return response.data;
  }

  /**
   * Show page
   */
  async get(
    contextType: 'courses' | 'groups' | 'users',
    contextId: string | number,
    url: string
  ): Promise<Page> {
    const response = await this.requestClient.get<Page>(
      `/${contextType}/${contextId}/pages/${encodeURIComponent(url)}`
    );
    return response.data;
  }

  /**
   * Update page
   */
  async update(
    contextType: 'courses' | 'groups' | 'users',
    contextId: string | number,
    url: string,
    page: Partial<Page>
  ): Promise<Page> {
    const response = await this.requestClient.put<Page>(
      `/${contextType}/${contextId}/pages/${encodeURIComponent(url)}`,
      { wiki_page: page }
    );
    return response.data;
  }

  /**
   * Delete page
   */
  async delete(
    contextType: 'courses' | 'groups' | 'users',
    contextId: string | number,
    url: string
  ): Promise<Page> {
    const response = await this.requestClient.delete<Page>(
      `/${contextType}/${contextId}/pages/${encodeURIComponent(url)}`
    );
    return response.data;
  }

  /**
   * List revisions
   */
  async listRevisions(
    contextType: 'courses' | 'groups' | 'users',
    contextId: string | number,
    url: string,
    params?: PaginationParams
  ): Promise<PageRevision[]> {
    const queryParams: string[] = [];
    if (params?.per_page) queryParams.push(`per_page=${params.per_page}`);
    if (params?.page) queryParams.push(`page=${params.page}`);
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<PageRevision[]>(
      `/${contextType}/${contextId}/pages/${encodeURIComponent(url)}/revisions${query}`
    );
    return response.data;
  }

  /**
   * Show revision
   */
  async getRevision(
    contextType: 'courses' | 'groups' | 'users',
    contextId: string | number,
    url: string,
    revisionId: string | number
  ): Promise<PageRevision> {
    const response = await this.requestClient.get<PageRevision>(
      `/${contextType}/${contextId}/pages/${encodeURIComponent(url)}/revisions/${revisionId}`
    );
    return response.data;
  }

  /**
   * Revert to revision
   */
  async revertToRevision(
    contextType: 'courses' | 'groups' | 'users',
    contextId: string | number,
    url: string,
    revisionId: string | number
  ): Promise<Page> {
    const response = await this.requestClient.post<Page>(
      `/${contextType}/${contextId}/pages/${encodeURIComponent(url)}/revisions/${revisionId}`
    );
    return response.data;
  }
}

