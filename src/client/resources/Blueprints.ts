// Blueprints API Resource

import { RequestClient } from '../../utils/request';
import {
  BlueprintCourse,
  BlueprintTemplate,
  BlueprintSubscription,
  BlueprintMigration,
  BlueprintImport,
} from '../types';
import { PaginationParams } from '../../utils/pagination';

export class Blueprints {
  constructor(private requestClient: RequestClient) {}

  /**
   * List blueprint courses
   */
  async listBlueprints(
    courseId: string | number,
    params?: PaginationParams
  ): Promise<BlueprintCourse[]> {
    const queryParams: string[] = [];
    if (params?.per_page) queryParams.push(`per_page=${params.per_page}`);
    if (params?.page) queryParams.push(`page=${params.page}`);
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<BlueprintCourse[]>(
      `/courses/${courseId}/blueprint_templates${query}`
    );
    return response.data;
  }

  /**
   * Get blueprint course
   */
  async getBlueprint(courseId: string | number): Promise<BlueprintCourse> {
    const response = await this.requestClient.get<BlueprintCourse>(
      `/courses/${courseId}/blueprint_templates/blueprint`
    );
    return response.data;
  }

  /**
   * Get blueprint template
   */
  async getTemplate(templateId: string | number): Promise<BlueprintTemplate> {
    const response = await this.requestClient.get<BlueprintTemplate>(
      `/blueprint_templates/${templateId}`
    );
    return response.data;
  }

  /**
   * List blueprint subscriptions
   */
  async listSubscriptions(
    templateId: string | number,
    params?: PaginationParams
  ): Promise<BlueprintSubscription[]> {
    const queryParams: string[] = [];
    if (params?.per_page) queryParams.push(`per_page=${params.per_page}`);
    if (params?.page) queryParams.push(`page=${params.page}`);
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<BlueprintSubscription[]>(
      `/blueprint_templates/${templateId}/subscriptions${query}`
    );
    return response.data;
  }

  /**
   * Get blueprint subscription
   */
  async getSubscription(
    templateId: string | number,
    subscriptionId: string | number
  ): Promise<BlueprintSubscription> {
    const response = await this.requestClient.get<BlueprintSubscription>(
      `/blueprint_templates/${templateId}/subscriptions/${subscriptionId}`
    );
    return response.data;
  }

  /**
   * Create blueprint subscription
   */
  async createSubscription(
    templateId: string | number,
    courseId: number
  ): Promise<BlueprintSubscription> {
    const response = await this.requestClient.post<BlueprintSubscription>(
      `/blueprint_templates/${templateId}/subscriptions`,
      { course_id: courseId }
    );
    return response.data;
  }

  /**
   * Update blueprint subscription
   */
  async updateSubscription(
    templateId: string | number,
    subscriptionId: string | number,
    updates: Partial<BlueprintSubscription>
  ): Promise<BlueprintSubscription> {
    const response = await this.requestClient.put<BlueprintSubscription>(
      `/blueprint_templates/${templateId}/subscriptions/${subscriptionId}`,
      updates
    );
    return response.data;
  }

  /**
   * Delete blueprint subscription
   */
  async deleteSubscription(
    templateId: string | number,
    subscriptionId: string | number
  ): Promise<BlueprintSubscription> {
    const response = await this.requestClient.delete<BlueprintSubscription>(
      `/blueprint_templates/${templateId}/subscriptions/${subscriptionId}`
    );
    return response.data;
  }

  /**
   * List blueprint migrations
   */
  async listMigrations(
    templateId: string | number,
    params?: PaginationParams
  ): Promise<BlueprintMigration[]> {
    const queryParams: string[] = [];
    if (params?.per_page) queryParams.push(`per_page=${params.per_page}`);
    if (params?.page) queryParams.push(`page=${params.page}`);
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<BlueprintMigration[]>(
      `/blueprint_templates/${templateId}/migrations${query}`
    );
    return response.data;
  }

  /**
   * Get blueprint migration
   */
  async getMigration(
    templateId: string | number,
    migrationId: string | number
  ): Promise<BlueprintMigration> {
    const response = await this.requestClient.get<BlueprintMigration>(
      `/blueprint_templates/${templateId}/migrations/${migrationId}`
    );
    return response.data;
  }

  /**
   * Get blueprint import
   */
  async getImport(
    templateId: string | number,
    importId: string | number
  ): Promise<BlueprintImport> {
    const response = await this.requestClient.get<BlueprintImport>(
      `/blueprint_templates/${templateId}/migrations/${importId}/imports/${importId}`
    );
    return response.data;
  }

  /**
   * List blueprint imports
   */
  async listImports(
    templateId: string | number,
    migrationId: string | number,
    params?: PaginationParams
  ): Promise<BlueprintImport[]> {
    const queryParams: string[] = [];
    if (params?.per_page) queryParams.push(`per_page=${params.per_page}`);
    if (params?.page) queryParams.push(`page=${params.page}`);
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<BlueprintImport[]>(
      `/blueprint_templates/${templateId}/migrations/${migrationId}/imports${query}`
    );
    return response.data;
  }
}

