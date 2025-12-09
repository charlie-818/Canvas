// Calendar Events API Resource

import { RequestClient } from '../../utils/request';
import { CalendarEvent } from '../types';
import { PaginationParams } from '../../utils/pagination';

export class CalendarEvents {
  constructor(private requestClient: RequestClient) {}

  /**
   * List calendar events
   */
  async list(params?: {
    type?: string;
    start_date?: string;
    end_date?: string;
    undated?: boolean;
    all_events?: boolean;
    context_codes?: string[];
    excludes?: string[];
  } & PaginationParams): Promise<CalendarEvent[]> {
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
    const response = await this.requestClient.get<CalendarEvent[]>(`/calendar_events${query}`);
    return response.data;
  }

  /**
   * Create calendar event
   */
  async create(
    contextType: 'courses' | 'groups' | 'users',
    contextId: string | number,
    event: Partial<CalendarEvent>
  ): Promise<CalendarEvent> {
    const response = await this.requestClient.post<CalendarEvent>(
      `/${contextType}/${contextId}/calendar_events`,
      { calendar_event: event }
    );
    return response.data;
  }

  /**
   * Get single calendar event
   */
  async get(eventId: string | number): Promise<CalendarEvent> {
    const response = await this.requestClient.get<CalendarEvent>(`/calendar_events/${eventId}`);
    return response.data;
  }

  /**
   * Update calendar event
   */
  async update(eventId: string | number, event: Partial<CalendarEvent>): Promise<CalendarEvent> {
    const response = await this.requestClient.put<CalendarEvent>(
      `/calendar_events/${eventId}`,
      { calendar_event: event }
    );
    return response.data;
  }

  /**
   * Delete calendar event
   */
  async delete(eventId: string | number, cancelReason?: string): Promise<CalendarEvent> {
    const query = cancelReason ? `?cancel_reason=${encodeURIComponent(cancelReason)}` : '';
    const response = await this.requestClient.delete<CalendarEvent>(
      `/calendar_events/${eventId}${query}`
    );
    return response.data;
  }

  /**
   * Reserve time slot
   */
  async reserveTimeSlot(
    appointmentGroupId: string | number,
    slotId: string | number,
    comments?: string
  ): Promise<CalendarEvent> {
    const body = comments ? { comments } : {};
    const response = await this.requestClient.post<CalendarEvent>(
      `/appointment_groups/${appointmentGroupId}/appointments/${slotId}/reservations`,
      body
    );
    return response.data;
  }

  /**
   * Get reservable time slots
   */
  async getReservableTimeSlots(
    appointmentGroupId: string | number
  ): Promise<CalendarEvent[]> {
    const response = await this.requestClient.get<CalendarEvent[]>(
      `/appointment_groups/${appointmentGroupId}/appointments`
    );
    return response.data;
  }
}

