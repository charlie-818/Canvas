// Announcements API Resource

import { RequestClient } from '../../utils/request';
import { Announcement, ExternalFeed } from '../types';
import { PaginationParams } from '../../utils/pagination';

export class Announcements {
  constructor(private requestClient: RequestClient) {}

  /**
   * List announcements
   */
  async list(params?: {
    context_codes: string[];
    start_date?: string;
    end_date?: string;
    available_after?: string;
    active_only?: boolean;
    latest_only?: boolean;
    include?: string[];
  } & PaginationParams): Promise<Announcement[]> {
    const queryParams: string[] = [];
    if (params) {
      if (params.context_codes) {
        params.context_codes.forEach((code) => queryParams.push(`context_codes[]=${encodeURIComponent(code)}`));
      }
      if (params.start_date) queryParams.push(`start_date=${encodeURIComponent(params.start_date)}`);
      if (params.end_date) queryParams.push(`end_date=${encodeURIComponent(params.end_date)}`);
      if (params.available_after) queryParams.push(`available_after=${encodeURIComponent(params.available_after)}`);
      if (params.active_only !== undefined) queryParams.push(`active_only=${params.active_only}`);
      if (params.latest_only !== undefined) queryParams.push(`latest_only=${params.latest_only}`);
      if (params.include) {
        params.include.forEach((inc) => queryParams.push(`include[]=${inc}`));
      }
      if (params.per_page) queryParams.push(`per_page=${params.per_page}`);
      if (params.page) queryParams.push(`page=${params.page}`);
    }
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<Announcement[]>(`/announcements${query}`);
    return response.data;
  }

  /**
   * List external feeds for course
   */
  async listExternalFeeds(
    courseId: string | number,
    params?: PaginationParams
  ): Promise<ExternalFeed[]> {
    const queryParams: string[] = [];
    if (params?.per_page) queryParams.push(`per_page=${params.per_page}`);
    if (params?.page) queryParams.push(`page=${params.page}`);
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<ExternalFeed[]>(
      `/courses/${courseId}/external_feeds${query}`
    );
    return response.data;
  }

  /**
   * List external feeds for group
   */
  async listExternalFeedsForGroup(
    groupId: string | number,
    params?: PaginationParams
  ): Promise<ExternalFeed[]> {
    const queryParams: string[] = [];
    if (params?.per_page) queryParams.push(`per_page=${params.per_page}`);
    if (params?.page) queryParams.push(`page=${params.page}`);
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<ExternalFeed[]>(
      `/groups/${groupId}/external_feeds${query}`
    );
    return response.data;
  }

  /**
   * Create external feed for course
   */
  async createExternalFeed(
    courseId: string | number,
    feed: {
      url: string;
      header_match?: string;
      verbosity?: 'full' | 'truncate' | 'link_only';
    }
  ): Promise<ExternalFeed> {
    const response = await this.requestClient.post<ExternalFeed>(
      `/courses/${courseId}/external_feeds`,
      { external_feed: feed }
    );
    return response.data;
  }

  /**
   * Create external feed for group
   */
  async createExternalFeedForGroup(
    groupId: string | number,
    feed: {
      url: string;
      header_match?: string;
      verbosity?: 'full' | 'truncate' | 'link_only';
    }
  ): Promise<ExternalFeed> {
    const response = await this.requestClient.post<ExternalFeed>(
      `/groups/${groupId}/external_feeds`,
      { external_feed: feed }
    );
    return response.data;
  }

  /**
   * Delete external feed
   */
  async deleteExternalFeed(
    courseId: string | number,
    feedId: string | number
  ): Promise<ExternalFeed> {
    const response = await this.requestClient.delete<ExternalFeed>(
      `/courses/${courseId}/external_feeds/${feedId}`
    );
    return response.data;
  }

  /**
   * Delete external feed for group
   */
  async deleteExternalFeedForGroup(
    groupId: string | number,
    feedId: string | number
  ): Promise<ExternalFeed> {
    const response = await this.requestClient.delete<ExternalFeed>(
      `/groups/${groupId}/external_feeds/${feedId}`
    );
    return response.data;
  }
}

