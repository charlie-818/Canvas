// Modules API Resource

import { RequestClient } from '../../utils/request';
import { Module, ModuleItem } from '../types';
import { PaginationParams } from '../../utils/pagination';

export class Modules {
  constructor(private requestClient: RequestClient) {}

  /**
   * List modules
   */
  async list(
    courseId: string | number,
    params?: {
      include?: string[];
      search_term?: string;
      student_id?: number;
    } & PaginationParams
  ): Promise<Module[]> {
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
    const response = await this.requestClient.get<Module[]>(
      `/courses/${courseId}/modules${query}`
    );
    return response.data;
  }

  /**
   * Show module
   */
  async get(
    courseId: string | number,
    moduleId: string | number,
    params?: { include?: string[]; student_id?: number }
  ): Promise<Module> {
    const queryParams: string[] = [];
    if (params?.include) {
      params.include.forEach((inc) => queryParams.push(`include[]=${inc}`));
    }
    if (params?.student_id) queryParams.push(`student_id=${params.student_id}`);
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<Module>(
      `/courses/${courseId}/modules/${moduleId}${query}`
    );
    return response.data;
  }

  /**
   * Create module
   */
  async create(
    courseId: string | number,
    module: {
      name: string;
      position?: number;
      unlock_at?: string;
      require_sequential_progress?: boolean;
      prerequisite_module_ids?: number[];
      publish_final_grade?: boolean;
    }
  ): Promise<Module> {
    const response = await this.requestClient.post<Module>(
      `/courses/${courseId}/modules`,
      { module }
    );
    return response.data;
  }

  /**
   * Update module
   */
  async update(
    courseId: string | number,
    moduleId: string | number,
    module: Partial<Module>
  ): Promise<Module> {
    const response = await this.requestClient.put<Module>(
      `/courses/${courseId}/modules/${moduleId}`,
      { module }
    );
    return response.data;
  }

  /**
   * Delete module
   */
  async delete(courseId: string | number, moduleId: string | number): Promise<Module> {
    const response = await this.requestClient.delete<Module>(
      `/courses/${courseId}/modules/${moduleId}`
    );
    return response.data;
  }

  /**
   * List module items
   */
  async listItems(
    courseId: string | number,
    moduleId: string | number,
    params?: {
      include?: string[];
      search_term?: string;
      student_id?: number;
    } & PaginationParams
  ): Promise<ModuleItem[]> {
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
    const response = await this.requestClient.get<ModuleItem[]>(
      `/courses/${courseId}/modules/${moduleId}/items${query}`
    );
    return response.data;
  }

  /**
   * Show module item
   */
  async getItem(
    courseId: string | number,
    moduleId: string | number,
    itemId: string | number,
    params?: { include?: string[]; student_id?: number }
  ): Promise<ModuleItem> {
    const queryParams: string[] = [];
    if (params?.include) {
      params.include.forEach((inc) => queryParams.push(`include[]=${inc}`));
    }
    if (params?.student_id) queryParams.push(`student_id=${params.student_id}`);
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<ModuleItem>(
      `/courses/${courseId}/modules/${moduleId}/items/${itemId}${query}`
    );
    return response.data;
  }

  /**
   * Create module item
   */
  async createItem(
    courseId: string | number,
    moduleId: string | number,
    item: {
      type: string;
      content_id?: number;
      title?: string;
      position?: number;
      indent?: number;
      page_url?: string;
      external_url?: string;
      new_tab?: boolean;
      completion_requirement?: {
        type: string;
        min_score?: number;
      };
    }
  ): Promise<ModuleItem> {
    const response = await this.requestClient.post<ModuleItem>(
      `/courses/${courseId}/modules/${moduleId}/items`,
      { module_item: item }
    );
    return response.data;
  }

  /**
   * Update module item
   */
  async updateItem(
    courseId: string | number,
    moduleId: string | number,
    itemId: string | number,
    item: Partial<ModuleItem>
  ): Promise<ModuleItem> {
    const response = await this.requestClient.put<ModuleItem>(
      `/courses/${courseId}/modules/${moduleId}/items/${itemId}`,
      { module_item: item }
    );
    return response.data;
  }

  /**
   * Delete module item
   */
  async deleteItem(
    courseId: string | number,
    moduleId: string | number,
    itemId: string | number
  ): Promise<ModuleItem> {
    const response = await this.requestClient.delete<ModuleItem>(
      `/courses/${courseId}/modules/${moduleId}/items/${itemId}`
    );
    return response.data;
  }

  /**
   * Mark module item as done/not done
   */
  async markItemDone(
    courseId: string | number,
    moduleId: string | number,
    itemId: string | number
  ): Promise<void> {
    await this.requestClient.put<void>(
      `/courses/${courseId}/modules/${moduleId}/items/${itemId}/done`
    );
  }

  /**
   * Mark module item as not done
   */
  async markItemNotDone(
    courseId: string | number,
    moduleId: string | number,
    itemId: string | number
  ): Promise<void> {
    await this.requestClient.delete<void>(
      `/courses/${courseId}/modules/${moduleId}/items/${itemId}/done`
    );
  }
}

