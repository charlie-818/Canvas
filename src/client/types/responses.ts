// Canvas API Response Types

import {
  Account,
  Course,
  Assignment,
  AssignmentGroup,
  User,
  Enrollment,
  Submission,
  File,
  Page,
  Module,
  ModuleItem,
  Quiz,
  DiscussionTopic,
  DiscussionEntry,
  CalendarEvent,
  Group,
  Collaboration,
  Conference,
  Announcement,
  AppointmentGroup,
  AccountCalendar,
  AccessToken,
  BlueprintCourse,
} from './index';

// Pagination response wrapper
export interface PaginatedResponse<T> {
  data: T[];
  links?: {
    current?: string;
    next?: string;
    prev?: string;
    first?: string;
    last?: string;
  };
  meta?: {
    pagination?: {
      page?: number;
      pages?: number;
      per_page?: number;
      count?: number;
    };
  };
}

// Analytics Response Types
export interface CourseParticipationData {
  date: string;
  participations: number;
  views: number;
}

export interface UserParticipationData {
  page_views: Record<string, number>;
  participations: Array<{
    created_at: string;
    url: string;
  }>;
}

export interface CourseAssignmentData {
  assignment_id: number;
  title: string;
  points_possible: number;
  due_at?: string;
  unlock_at?: string;
  muted: boolean;
  min_score?: number;
  max_score?: number;
  median?: number;
  first_quartile?: number;
  third_quartile?: number;
  tardiness_breakdown: {
    on_time: number;
    missing: number;
    late: number;
  };
  grade?: string;
  submission?: {
    id: number;
    grade?: string;
    score?: number;
    submitted_at?: string;
  };
}

export interface UserAssignmentData {
  assignment_id: number;
  title: string;
  points_possible: number;
  due_at?: string;
  unlock_at?: string;
  muted: boolean;
  min_score?: number;
  max_score?: number;
  median?: number;
  first_quartile?: number;
  third_quartile?: number;
  tardiness_breakdown: {
    on_time: number;
    missing: number;
    late: number;
  };
  grade?: string;
  submission?: {
    id: number;
    grade?: string;
    score?: number;
    submitted_at?: string;
  };
}

export interface CourseStudentSummary {
  id: number;
  page_views: number;
  participations: number;
  tardiness_breakdown: {
    on_time: number;
    missing: number;
    late: number;
    total: number;
  };
  max_score?: number;
  min_score?: number;
  current_score?: number;
  final_score?: number;
  current_grade?: string;
  final_grade?: string;
  unposted_current_score?: number;
  unposted_final_score?: number;
  unposted_current_grade?: string;
  unposted_final_grade?: string;
}

export interface UserCommunicationData {
  [date: string]: {
    instructorMessages?: number;
    studentMessages?: number;
  };
}

export interface DepartmentParticipationData {
  by_date: Record<string, number>;
  by_category: {
    announcements?: number;
    assignments?: number;
    collaborations?: number;
    conferences?: number;
    discussions?: number;
    files?: number;
    general?: number;
    grades?: number;
    groups?: number;
    modules?: number;
    other?: number;
    pages?: number;
    quizzes?: number;
  };
}

export interface DepartmentGradeData {
  [grade: string]: number;
}

export interface DepartmentStatistics {
  [key: string]: any;
}

// Account Settings
export interface AccountSettings {
  default_storage_quota_mb?: number;
  default_user_storage_quota_mb?: number;
  default_group_storage_quota_mb?: number;
  default_time_zone?: string;
  sis_account_id?: string;
  integration_id?: string;
  lti_guid?: string;
}

// Help Links
export interface HelpLink {
  id: string;
  text: string;
  subtext?: string;
  url: string;
  type: string;
  available_to: string[];
}

// Admin
export interface Admin {
  id: number;
  role: string;
  user: User;
  workflow_state: string;
  created_at?: string;
}

// Assignment Extension
export interface AssignmentExtension {
  assignment_id: number;
  user_id: number;
  extra_attempts: number;
}

// External Feed
export interface ExternalFeed {
  id: number;
  display_name: string;
  url: string;
  header_match?: string;
  created_at: string;
  verbosity: string;
}

// Quiz Submission
export interface QuizSubmission {
  id: number;
  quiz_id: number;
  user_id: number;
  submission_id: number;
  started_at?: string;
  finished_at?: string;
  end_at?: string;
  attempt: number;
  extra_attempts?: number;
  extra_time?: number;
  manually_unlocked?: boolean;
  time_spent?: number;
  score?: number;
  score_before_regrade?: number;
  kept_score?: number;
  fudge_points?: number;
  has_seen_results?: boolean;
  workflow_state: string;
  overdue_and_needs_submission?: boolean;
}

// Quiz Question
export interface QuizQuestion {
  id: number;
  quiz_id: number;
  position: number;
  question_name: string;
  question_type: string;
  question_text: string;
  points_possible: number;
  correct_comments?: string;
  incorrect_comments?: string;
  neutral_comments?: string;
  answers?: Array<{
    id: number;
    text: string;
    html?: string;
    weight?: number;
    comments?: string;
    comments_html?: string;
  }>;
}

// Page Revision
export interface PageRevision {
  revision_id: number;
  updated_at: string;
  latest: boolean;
  edited_by?: User;
  url?: string;
  title?: string;
  body?: string;
}

// Blueprint Template
export interface BlueprintTemplate {
  id: number;
  course_id: number;
  last_export_completed_at?: string;
  last_import_completed_at?: string;
  associated_course_count?: number;
  latest_migration?: BlueprintMigration;
}

// Blueprint Subscription
export interface BlueprintSubscription {
  id: number;
  template_id: number;
  blueprint_course: BlueprintCourse;
}

// Blueprint Migration
export interface BlueprintMigration {
  id: number;
  template_id: number;
  user_id: number;
  workflow_state: string;
  created_at: string;
  exports_started_at?: string;
  imports_queued_at?: string;
  imports_completed_at?: string;
  comment?: string;
}

// Blueprint Import
export interface BlueprintImport {
  id: number;
  template_id: number;
  migration_id: number;
  state: string;
  subscription_id?: number;
}

// Progress
export interface Progress {
  id: number;
  context_id: number;
  context_type: string;
  user_id: number;
  tag: string;
  completion?: number;
  workflow_state: string;
  created_at: string;
  updated_at: string;
  message?: string;
  url?: string;
}

// Activity Stream
export interface ActivityStreamItem {
  id: string;
  title: string;
  message: string;
  type: string;
  read_state: string;
  created_at: string;
  updated_at?: string;
  context_type?: string;
  course_id?: number;
  group_id?: number;
  html_url?: string;
}

// Course Settings
export interface CourseSettings {
  allow_student_discussion_topics?: boolean;
  allow_student_forum_attachments?: boolean;
  allow_student_discussion_editing?: boolean;
  allow_student_organized_groups?: boolean;
  filter_speed_grader_by_student_group?: boolean;
  hide_final_grades?: boolean;
  hide_distribution_graphs?: boolean;
  hide_sections_on_course_users_page?: boolean;
  lock_all_announcements?: boolean;
  usage_rights_required?: boolean;
  restrict_student_past_view?: boolean;
  restrict_student_past_view_value?: number;
  show_announcements_on_home_page?: boolean;
  home_page_announcement_limit?: number;
  syllabus_course_summary?: boolean;
  default_due_time?: string;
  conditional_release?: boolean;
}

// Error Response
export interface CanvasError {
  errors?: Array<{
    message: string;
    attribute?: string;
  }>;
  error?: string;
  error_report_id?: number;
}

