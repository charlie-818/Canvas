// Accounts API Resource

import { RequestClient } from '../../utils/request';
import { Account, Admin, AccountSettings, HelpLink } from '../types';
import { PaginationParams } from '../../utils/pagination';

export class Accounts {
  constructor(private requestClient: RequestClient) {}

  /**
   * List accounts
   */
  async list(params?: PaginationParams): Promise<Account[]> {
    const query = params ? `?per_page=${params.per_page || 100}&page=${params.page || 1}` : '';
    const response = await this.requestClient.get<Account[]>(`/accounts${query}`);
    return response.data;
  }

  /**
   * Get a single account
   */
  async get(accountId: string | number): Promise<Account> {
    const response = await this.requestClient.get<Account>(`/accounts/${accountId}`);
    return response.data;
  }

  /**
   * Get accounts that admins can manage
   */
  async getManageableAccounts(params?: PaginationParams): Promise<Account[]> {
    const query = params ? `?per_page=${params.per_page || 100}&page=${params.page || 1}` : '';
    const response = await this.requestClient.get<Account[]>(`/manageable_accounts${query}`);
    return response.data;
  }

  /**
   * Get accounts that users can create courses in
   */
  async getCourseCreationAccounts(params?: PaginationParams): Promise<Account[]> {
    const query = params ? `?per_page=${params.per_page || 100}&page=${params.page || 1}` : '';
    const response = await this.requestClient.get<Account[]>(`/course_creation_accounts${query}`);
    return response.data;
  }

  /**
   * Get accounts that users can view through their admin course enrollments
   */
  async getCourseAccounts(params?: PaginationParams): Promise<Account[]> {
    const query = params ? `?per_page=${params.per_page || 100}&page=${params.page || 1}` : '';
    const response = await this.requestClient.get<Account[]>(`/course_accounts${query}`);
    return response.data;
  }

  /**
   * Get account permissions
   */
  async getPermissions(
    accountId: string | number,
    permissions: string[]
  ): Promise<Record<string, string>> {
    const query = permissions.map((p) => `permissions[]=${encodeURIComponent(p)}`).join('&');
    const response = await this.requestClient.get<Record<string, string>>(
      `/accounts/${accountId}/permissions?${query}`
    );
    return response.data;
  }

  /**
   * Get account settings
   */
  async getSettings(accountId: string | number): Promise<AccountSettings> {
    const response = await this.requestClient.get<{ settings: AccountSettings }>(
      `/accounts/${accountId}/settings`
    );
    return response.data.settings;
  }

  /**
   * Update account settings
   */
  async updateSettings(
    accountId: string | number,
    settings: Partial<AccountSettings>
  ): Promise<AccountSettings> {
    const response = await this.requestClient.put<{ settings: AccountSettings }>(
      `/accounts/${accountId}/settings`,
      settings
    );
    return response.data.settings;
  }

  /**
   * Get account help links
   */
  async getHelpLinks(accountId: string | number): Promise<HelpLink[]> {
    const response = await this.requestClient.get<{ help_links: HelpLink[] }>(
      `/accounts/${accountId}/help_links`
    );
    return response.data.help_links;
  }

  /**
   * List account admins
   */
  async listAdmins(
    accountId: string | number,
    params?: {
      user_id?: number;
      user_ids?: number[];
      search_term?: string;
      include_deleted?: boolean;
    } & PaginationParams
  ): Promise<Admin[]> {
    const queryParams: string[] = [];
    if (params?.user_id) queryParams.push(`user_id=${params.user_id}`);
    if (params?.user_ids) {
      params.user_ids.forEach((id) => queryParams.push(`user_ids[]=${id}`));
    }
    if (params?.search_term) queryParams.push(`search_term=${encodeURIComponent(params.search_term)}`);
    if (params?.include_deleted) queryParams.push('include_deleted=true');
    if (params?.per_page) queryParams.push(`per_page=${params.per_page}`);
    if (params?.page) queryParams.push(`page=${params.page}`);
    const query = queryParams.length > 0 ? `?${queryParams.join('&')}` : '';
    const response = await this.requestClient.get<Admin[]>(`/accounts/${accountId}/admins${query}`);
    return response.data;
  }

  /**
   * Make an account admin
   */
  async makeAdmin(
    accountId: string | number,
    userId: number,
    role?: string
  ): Promise<Admin> {
    const body: any = { user_id: userId };
    if (role) body.role = role;
    const response = await this.requestClient.post<Admin>(
      `/accounts/${accountId}/admins`,
      body
    );
    return response.data;
  }

  /**
   * Remove account admin
   */
  async removeAdmin(accountId: string | number, userId: number): Promise<Admin> {
    const response = await this.requestClient.delete<Admin>(
      `/accounts/${accountId}/admins/${userId}`
    );
    return response.data;
  }

  /**
   * List my admin roles
   */
  async listMyAdminRoles(accountId: string | number): Promise<Admin[]> {
    const response = await this.requestClient.get<Admin[]>(
      `/accounts/${accountId}/admins/self`
    );
    return response.data;
  }

  /**
   * List courses in account
   */
  async listCourses(
    accountId: string | number,
    params?: {
      with_enrollments?: boolean;
      enrollment_type?: string[];
      enrollment_workflow_state?: string[];
      published?: boolean;
      completed?: boolean;
      blueprint?: boolean;
      blueprint_associated?: boolean;
      public?: boolean;
      by_teachers?: number[];
      by_subaccounts?: number[];
      hide_enrollmentless_courses?: boolean;
      state?: string[];
      enrollment_term_id?: number;
      search_term?: string;
      include?: string[];
      sort?: string;
      order?: 'asc' | 'desc';
      search_by?: 'course' | 'teacher';
      starts_before?: string;
      ends_after?: string;
      homeroom?: boolean;
    } & PaginationParams
  ): Promise<any[]> {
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
    const response = await this.requestClient.get<any[]>(`/accounts/${accountId}/courses${query}`);
    return response.data;
  }
}

