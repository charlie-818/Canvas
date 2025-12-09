// Account Calendars API Resource

import { RequestClient } from '../../utils/request';
import { AccountCalendar } from '../types';
import { PaginationParams } from '../../utils/pagination';

export class AccountCalendars {
  constructor(private requestClient: RequestClient) {}

  /**
   * List available account calendars
   */
  async listAvailable(params?: {
    search_term?: string;
  } & PaginationParams): Promise<AccountCalendar[]> {
    const queryParams: string[] = [];
    if (params?.search_term) {
      queryParams.push(`search_term=${encodeURIComponent(params.search_term)}`);
    }
    if (params?.per_page) queryParams.push(`per_page=${params.per_page}`);
    if (params?.page) queryParams.push(`page=${params.page}`);
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<AccountCalendar[]>(`/account_calendars${query}`);
    return response.data;
  }

  /**
   * List account calendars for account
   */
  async listForAccount(
    accountId: string | number,
    params?: {
      search_term?: string;
      filter?: 'visible' | 'hidden';
    } & PaginationParams
  ): Promise<AccountCalendar[]> {
    const queryParams: string[] = [];
    if (params?.search_term) {
      queryParams.push(`search_term=${encodeURIComponent(params.search_term)}`);
    }
    if (params?.filter) {
      queryParams.push(`filter=${params.filter}`);
    }
    if (params?.per_page) queryParams.push(`per_page=${params.per_page}`);
    if (params?.page) queryParams.push(`page=${params.page}`);
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<{ calendars: AccountCalendar[] }>(
      `/accounts/${accountId}/account_calendars${query}`
    );
    return response.data.calendars;
  }

  /**
   * Update account calendar
   */
  async update(
    accountCalendarId: string | number,
    updates: {
      visible?: boolean;
      auto_subscribe?: boolean;
    }
  ): Promise<AccountCalendar> {
    const response = await this.requestClient.put<AccountCalendar>(
      `/account_calendars/${accountCalendarId}`,
      updates
    );
    return response.data;
  }

  /**
   * Bulk update account calendars
   */
  async bulkUpdate(
    accountId: string | number,
    calendars: Array<{
      id: number;
      visible?: boolean;
      auto_subscribe?: boolean;
    }>
  ): Promise<AccountCalendar[]> {
    const response = await this.requestClient.put<AccountCalendar[]>(
      `/accounts/${accountId}/account_calendars`,
      calendars
    );
    return response.data;
  }
}

