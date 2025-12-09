// Files API Resource

import { RequestClient } from '../../utils/request';
import { File } from '../types';
import { PaginationParams } from '../../utils/pagination';

export class Files {
  constructor(private requestClient: RequestClient) {}

  /**
   * List files
   */
  async list(
    contextType: 'courses' | 'users' | 'groups' | 'folders',
    contextId: string | number,
    params?: {
      content_types?: string[];
      exclude_content_types?: string[];
      search_term?: string;
      include?: string[];
      only?: string[];
      sort?: string;
      order?: 'asc' | 'desc';
    } & PaginationParams
  ): Promise<File[]> {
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
    const response = await this.requestClient.get<File[]>(
      `/${contextType}/${contextId}/files${query}`
    );
    return response.data;
  }

  /**
   * Get file
   */
  async get(
    fileId: string | number,
    params?: { include?: string[] }
  ): Promise<File> {
    const queryParams: string[] = [];
    if (params?.include) {
      params.include.forEach((inc) => queryParams.push(`include[]=${inc}`));
    }
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<File>(`/files/${fileId}${query}`);
    return response.data;
  }

  /**
   * Update file
   */
  async update(
    fileId: string | number,
    updates: {
      name?: string;
      parent_folder_id?: number;
      on_duplicate?: 'rename' | 'overwrite';
      lock_at?: string;
      unlock_at?: string;
      locked?: boolean;
      hidden?: boolean;
    }
  ): Promise<File> {
    const response = await this.requestClient.put<File>(`/files/${fileId}`, updates);
    return response.data;
  }

  /**
   * Delete file
   */
  async delete(fileId: string | number, event?: 'delete' | 'replace'): Promise<File> {
    const query = event ? `?event=${event}` : '';
    const response = await this.requestClient.delete<File>(`/files/${fileId}${query}`);
    return response.data;
  }

  /**
   * Upload file
   * Note: File uploads require special handling with multipart/form-data
   * You may need to use a library like 'form-data' for Node.js
   */
  async upload(
    contextType: 'courses' | 'users' | 'groups' | 'folders',
    contextId: string | number,
    file: any,
    params?: {
      name?: string;
      parent_folder_path?: string;
      on_duplicate?: 'rename' | 'overwrite';
      folder_id?: number;
    }
  ): Promise<File> {
    // Note: File uploads typically require multipart/form-data
    // This is a placeholder - implement with proper form-data handling
    const response = await this.requestClient.post<File>(
      `/${contextType}/${contextId}/files`,
      file,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        ...params,
      }
    );
    return response.data;
  }

  /**
   * Get file preview
   */
  async getPreview(fileId: string | number): Promise<any> {
    const response = await this.requestClient.get<any>(`/files/${fileId}/preview`);
    return response.data;
  }

  /**
   * Get public inline preview URL
   */
  async getPublicPreviewUrl(fileId: string | number): Promise<string> {
    const response = await this.requestClient.get<{ public_inline_url: string }>(
      `/files/${fileId}/public_url`
    );
    return response.data.public_inline_url;
  }
}

