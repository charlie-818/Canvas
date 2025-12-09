// Main Canvas API Client

import { RequestClient } from '../utils/request';
import { getAllPages } from '../utils/pagination';
import { Accounts } from './resources/Accounts';
import { Courses } from './resources/Courses';
import { Assignments } from './resources/Assignments';
import { Users } from './resources/Users';
import { Submissions } from './resources/Submissions';
import { Analytics } from './resources/Analytics';
import { Announcements } from './resources/Announcements';
import { AppointmentGroups } from './resources/AppointmentGroups';
import { AccountCalendars } from './resources/AccountCalendars';
import { Files } from './resources/Files';
import { Pages } from './resources/Pages';
import { Modules } from './resources/Modules';
import { Quizzes } from './resources/Quizzes';
import { Discussions } from './resources/Discussions';
import { CalendarEvents } from './resources/CalendarEvents';
import { Collaborations } from './resources/Collaborations';
import { Conferences } from './resources/Conferences';
import { Groups } from './resources/Groups';
import { Blueprints } from './resources/Blueprints';
import { AccessTokens } from './resources/AccessTokens';

export interface CanvasClientConfig {
  apiUrl: string;
  apiToken?: string;
  oauthToken?: string;
}

export class CanvasClient {
  private requestClient: RequestClient;
  
  public readonly accounts: Accounts;
  public readonly courses: Courses;
  public readonly assignments: Assignments;
  public readonly users: Users;
  public readonly submissions: Submissions;
  public readonly analytics: Analytics;
  public readonly announcements: Announcements;
  public readonly appointmentGroups: AppointmentGroups;
  public readonly accountCalendars: AccountCalendars;
  public readonly files: Files;
  public readonly pages: Pages;
  public readonly modules: Modules;
  public readonly quizzes: Quizzes;
  public readonly discussions: Discussions;
  public readonly calendarEvents: CalendarEvents;
  public readonly collaborations: Collaborations;
  public readonly conferences: Conferences;
  public readonly groups: Groups;
  public readonly blueprints: Blueprints;
  public readonly accessTokens: AccessTokens;

  constructor(config: CanvasClientConfig) {
    const baseURL = config.apiUrl.endsWith('/api/v1')
      ? config.apiUrl
      : `${config.apiUrl.replace(/\/$/, '')}/api/v1`;

    // Use OAuth token if provided, otherwise fall back to API token
    const token = config.oauthToken || config.apiToken;
    if (!token) {
      throw new Error('Either apiToken or oauthToken must be provided');
    }

    this.requestClient = new RequestClient(baseURL, token);

    // Initialize resource modules
    this.accounts = new Accounts(this.requestClient);
    this.courses = new Courses(this.requestClient);
    this.assignments = new Assignments(this.requestClient);
    this.users = new Users(this.requestClient);
    this.submissions = new Submissions(this.requestClient);
    this.analytics = new Analytics(this.requestClient);
    this.announcements = new Announcements(this.requestClient);
    this.appointmentGroups = new AppointmentGroups(this.requestClient);
    this.accountCalendars = new AccountCalendars(this.requestClient);
    this.files = new Files(this.requestClient);
    this.pages = new Pages(this.requestClient);
    this.modules = new Modules(this.requestClient);
    this.quizzes = new Quizzes(this.requestClient);
    this.discussions = new Discussions(this.requestClient);
    this.calendarEvents = new CalendarEvents(this.requestClient);
    this.collaborations = new Collaborations(this.requestClient);
    this.conferences = new Conferences(this.requestClient);
    this.groups = new Groups(this.requestClient);
    this.blueprints = new Blueprints(this.requestClient);
    this.accessTokens = new AccessTokens(this.requestClient);
  }

  /**
   * Get the underlying request client (for advanced usage)
   */
  getRequestClient(): RequestClient {
    return this.requestClient;
  }

  /**
   * Update the authentication token (useful for token refresh)
   */
  updateToken(token: string): void {
    this.requestClient.updateToken(token);
  }
}

