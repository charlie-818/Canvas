// Discussions API Resource

import { RequestClient } from '../../utils/request';
import { DiscussionTopic, DiscussionEntry } from '../types';
import { PaginationParams } from '../../utils/pagination';

export class Discussions {
  constructor(private requestClient: RequestClient) {}

  /**
   * List discussions
   */
  async list(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    params?: {
      only_announcements?: boolean;
      order_by?: 'position' | 'recent_activity';
      scope?: string;
      filter_by?: string;
      search_term?: string;
      exclude_context_module_locked_topics?: boolean;
    } & PaginationParams
  ): Promise<DiscussionTopic[]> {
    const queryParams: string[] = [];
    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined) {
          queryParams.push(`${key}=${encodeURIComponent(String(value))}`);
        }
      });
    }
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<DiscussionTopic[]>(
      `/${contextType}/${contextId}/discussion_topics${query}`
    );
    return response.data;
  }

  /**
   * Create discussion
   */
  async create(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    topic: Partial<DiscussionTopic>
  ): Promise<DiscussionTopic> {
    const response = await this.requestClient.post<DiscussionTopic>(
      `/${contextType}/${contextId}/discussion_topics`,
      { topic }
    );
    return response.data;
  }

  /**
   * Get single discussion
   */
  async get(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    topicId: string | number
  ): Promise<DiscussionTopic> {
    const response = await this.requestClient.get<DiscussionTopic>(
      `/${contextType}/${contextId}/discussion_topics/${topicId}`
    );
    return response.data;
  }

  /**
   * Update discussion
   */
  async update(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    topicId: string | number,
    topic: Partial<DiscussionTopic>
  ): Promise<DiscussionTopic> {
    const response = await this.requestClient.put<DiscussionTopic>(
      `/${contextType}/${contextId}/discussion_topics/${topicId}`,
      { topic }
    );
    return response.data;
  }

  /**
   * Delete discussion
   */
  async delete(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    topicId: string | number
  ): Promise<DiscussionTopic> {
    const response = await this.requestClient.delete<DiscussionTopic>(
      `/${contextType}/${contextId}/discussion_topics/${topicId}`
    );
    return response.data;
  }

  /**
   * Reorder pinned discussions
   */
  async reorderPinned(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    order: number[]
  ): Promise<void> {
    await this.requestClient.post<void>(
      `/${contextType}/${contextId}/discussion_topics/reorder`,
      { order }
    );
  }

  /**
   * Get full topic
   */
  async getFullTopic(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    topicId: string | number,
    params?: { include_new_entries?: boolean }
  ): Promise<DiscussionTopic> {
    const queryParams: string[] = [];
    if (params?.include_new_entries !== undefined) {
      queryParams.push(`include_new_entries=${params.include_new_entries}`);
    }
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<DiscussionTopic>(
      `/${contextType}/${contextId}/discussion_topics/${topicId}/view${query}`
    );
    return response.data;
  }

  /**
   * Post entry
   */
  async postEntry(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    topicId: string | number,
    entry: {
      message: string;
      attachment?: any;
    }
  ): Promise<DiscussionEntry> {
    const response = await this.requestClient.post<DiscussionEntry>(
      `/${contextType}/${contextId}/discussion_topics/${topicId}/entries`,
      { message: entry.message, attachment: entry.attachment }
    );
    return response.data;
  }

  /**
   * Update entry
   */
  async updateEntry(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    topicId: string | number,
    entryId: string | number,
    entry: { message: string }
  ): Promise<DiscussionEntry> {
    const response = await this.requestClient.put<DiscussionEntry>(
      `/${contextType}/${contextId}/discussion_topics/${topicId}/entries/${entryId}`,
      { message: entry.message }
    );
    return response.data;
  }

  /**
   * Delete entry
   */
  async deleteEntry(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    topicId: string | number,
    entryId: string | number
  ): Promise<DiscussionEntry> {
    const response = await this.requestClient.delete<DiscussionEntry>(
      `/${contextType}/${contextId}/discussion_topics/${topicId}/entries/${entryId}`
    );
    return response.data;
  }

  /**
   * List entries
   */
  async listEntries(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    topicId: string | number,
    params?: PaginationParams
  ): Promise<DiscussionEntry[]> {
    const queryParams: string[] = [];
    if (params?.per_page) queryParams.push(`per_page=${params.per_page}`);
    if (params?.page) queryParams.push(`page=${params.page}`);
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<DiscussionEntry[]>(
      `/${contextType}/${contextId}/discussion_topics/${topicId}/entries${query}`
    );
    return response.data;
  }

  /**
   * Mark topic as read
   */
  async markAsRead(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    topicId: string | number
  ): Promise<void> {
    await this.requestClient.put<void>(
      `/${contextType}/${contextId}/discussion_topics/${topicId}/read`
    );
  }

  /**
   * Mark all entries as read
   */
  async markAllAsRead(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    topicId: string | number
  ): Promise<void> {
    await this.requestClient.put<void>(
      `/${contextType}/${contextId}/discussion_topics/${topicId}/read_all`
    );
  }

  /**
   * Mark entry as read
   */
  async markEntryAsRead(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    topicId: string | number,
    entryId: string | number
  ): Promise<void> {
    await this.requestClient.put<void>(
      `/${contextType}/${contextId}/discussion_topics/${topicId}/entries/${entryId}/read`
    );
  }

  /**
   * Get single topic
   */
  async getSingleTopic(
    contextType: 'courses' | 'groups',
    contextId: string | number,
    topicId: string | number
  ): Promise<DiscussionTopic> {
    return this.get(contextType, contextId, topicId);
  }
}

