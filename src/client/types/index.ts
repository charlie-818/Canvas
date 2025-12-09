// Core Canvas API Types

export interface Account {
  id: number;
  name: string;
  uuid: string;
  parent_account_id?: number;
  root_account_id?: number;
  default_storage_quota_mb?: number;
  default_user_storage_quota_mb?: number;
  default_group_storage_quota_mb?: number;
  default_time_zone?: string;
  sis_account_id?: string;
  integration_id?: string;
  lti_guid?: string;
  workflow_state?: string;
}

export interface Course {
  id: number;
  name: string;
  account_id: number;
  uuid: string;
  start_at?: string;
  grading_standard_id?: number;
  is_public?: boolean;
  created_at: string;
  course_code: string;
  default_view: string;
  root_account_id: number;
  enrollment_term_id: number;
  end_at?: string;
  public_syllabus?: boolean;
  public_syllabus_to_auth?: boolean;
  public_description?: string;
  storage_quota_used_mb?: number;
  total_students?: number;
  hide_grades?: boolean;
  apply_assignment_group_weights?: boolean;
  calendar?: { ics?: string };
  time_zone?: string;
  blueprint?: boolean;
  blueprint_restrictions?: {
    content?: boolean;
    points?: boolean;
    due_dates?: boolean;
    availability_dates?: boolean;
  };
  blueprint_restrictions_by_object_type?: {
    assignment?: { content?: boolean; points?: boolean; due_dates?: boolean; availability_dates?: boolean };
    wiki_page?: { content?: boolean };
  };
  template?: boolean;
  course_format?: string;
  restrict_enrollments_to_course_dates?: boolean;
  workflow_state?: string;
  overridden_course_visibility?: string;
  course_visibility?: string;
  indexed?: boolean;
  concluded?: boolean;
  public_at?: string;
  open_enrollment?: boolean;
  self_enrollment?: boolean;
  license?: string;
  allow_student_assignment_edits?: boolean;
  allow_wiki_comments?: boolean;
  allow_student_forum_attachments?: boolean;
  allow_student_discussion_topics?: boolean;
  allow_student_discussion_editing?: boolean;
  lock_all_announcements?: boolean;
  restrict_student_past_view?: boolean;
  restrict_student_past_view_value?: number;
  show_announcements_on_home_page?: boolean;
  home_page_announcement_limit?: number;
  syllabus_body?: string;
  needs_grading_count?: number;
  homeroom_course?: boolean;
  course_color?: string;
  friendly_name?: string;
  enable_pace_plans?: boolean;
  course_progress?: {
    requirement_count?: number;
    requirement_completed_count?: number;
    next_requirement_url?: string;
    completed_at?: string;
  };
  term?: EnrollmentTerm;
  teachers?: User[];
  total_scores?: Array<{
    user_id: number;
    section_id: number;
    current_score?: number;
    final_score?: number;
    current_grade?: string;
    final_grade?: string;
  }>;
  sections?: Section[];
  total_students?: number;
  account_name?: string;
  concluded?: boolean;
  post_manually?: boolean;
}

export interface EnrollmentTerm {
  id: number;
  name: string;
  start_at?: string;
  end_at?: string;
  created_at?: string;
  workflow_state?: string;
  grading_period_group_id?: number;
  sis_term_id?: string;
  sis_import_id?: number;
  overrides?: {
    StudentEnrollment?: {
      start_at?: string;
      end_at?: string;
    };
    TeacherEnrollment?: {
      start_at?: string;
      end_at?: string;
    };
    TaEnrollment?: {
      start_at?: string;
      end_at?: string;
    };
  };
}

export interface User {
  id: number;
  name: string;
  created_at: string;
  sortable_name?: string;
  short_name?: string;
  sis_user_id?: string;
  integration_id?: string;
  login_id?: string;
  avatar_url?: string;
  enrollments?: Enrollment[];
  email?: string;
  locale?: string;
  last_login?: string;
  time_zone?: string;
  bio?: string;
  pronouns?: string;
}

export interface Enrollment {
  id: number;
  user_id: number;
  course_id: number;
  type: string;
  created_at: string;
  updated_at: string;
  associated_user_id?: number;
  start_at?: string;
  end_at?: string;
  last_activity_at?: string;
  last_attended_at?: string;
  total_activity_time?: number;
  root_account_id: number;
  user?: User;
  grades?: {
    html_url: string;
    current_grade?: string;
    final_grade?: string;
    current_score?: number;
    final_score?: number;
    current_points?: number;
    unposted_current_grade?: string;
    unposted_final_grade?: string;
    unposted_current_score?: number;
    unposted_final_score?: number;
    unposted_current_points?: number;
  };
  role?: string;
  role_id?: number;
  html_url: string;
  limit_privileges_to_course_section?: boolean;
  sis_import_id?: number;
  sis_account_id?: string;
  sis_course_id?: string;
  sis_section_id?: string;
  sis_user_id?: string;
  course_integration_id?: string;
  section_integration_id?: string;
  workflow_state: string;
}

export interface Assignment {
  id: number;
  name: string;
  description?: string;
  created_at: string;
  updated_at: string;
  due_at?: string;
  lock_at?: string;
  unlock_at?: string;
  has_overrides?: boolean;
  all_dates?: Array<{
    base?: boolean;
    title: string;
    due_at?: string;
    unlock_at?: string;
    lock_at?: string;
  }>;
  course_id: number;
  html_url: string;
  assignments_url?: string;
  submission_types: string[];
  has_submitted_submissions?: boolean;
  due_date_required?: boolean;
  max_score?: number;
  min_score?: number;
  in_closed_grading_period?: boolean;
  is_quiz_assignment?: boolean;
  can_duplicate?: boolean;
  original_course_id?: number;
  original_assignment_id?: number;
  original_lti_resource_link_id?: string;
  original_assignment_name?: string;
  original_quiz_id?: number;
  workflow_state: string;
  important_dates?: boolean;
  muted?: boolean;
  points_possible?: number;
  grading_type?: string;
  grading_standard_id?: number;
  position?: number;
  peer_reviews?: boolean;
  automatic_peer_reviews?: boolean;
  notify_of_update?: boolean;
  group_category_id?: number;
  post_to_sis?: boolean;
  moderated_grading?: boolean;
  omit_from_final_grade?: boolean;
  intra_group_peer_reviews?: boolean;
  anonymous_instructor_annotations?: boolean;
  anonymous_peer_reviews?: boolean;
  anonymous_grading?: boolean;
  graders_anonymous_to_graders?: boolean;
  grader_count?: number;
  grader_comments_visible_to_graders?: boolean;
  final_grader_id?: number;
  grader_names_visible_to_final_grader?: boolean;
  allowed_attempts?: number;
  annotatable_attachment_id?: number;
  hide_in_gradebook?: boolean;
  secure_params?: string;
  lti_context_id?: string;
  course?: Course;
  assignment_group_id?: number;
  assignment_group?: AssignmentGroup;
  allowed_extensions?: string[];
  turnitin_enabled?: boolean;
  vericite_enabled?: boolean;
  turnitin_settings?: {
    originality_report_visibility?: string;
    s_paper_check?: boolean;
    internet_check?: boolean;
    journal_check?: boolean;
    exclude_biblio?: boolean;
    exclude_quoted?: boolean;
    exclude_small_matches_type?: string;
    exclude_small_matches_value?: number;
  };
  grade_group_students_individually?: boolean;
  external_tool_tag_attributes?: {
    url?: string;
    new_tab?: boolean;
    resource_link_id?: string;
  };
  peer_review_count?: number;
  peer_reviews_assign_at?: string;
  anonymous_submissions?: boolean;
  only_visible_to_overrides?: boolean;
  locked_for_user?: boolean;
  submissions_download_url?: string;
  post_manually?: boolean;
  anonymize_students?: boolean;
  require_lockdown_browser?: boolean;
  important_dates?: boolean;
  anonymous_grading?: boolean;
  module_ids?: number[];
  rubric?: Rubric[];
  rubric_settings?: {
    id?: number;
    title?: string;
    points_possible?: number;
    free_form_criterion_comments?: boolean;
    hide_score_total?: boolean;
    hide_points?: boolean;
  };
}

export interface AssignmentGroup {
  id: number;
  name: string;
  position?: number;
  group_weight?: number;
  sis_source_id?: string;
  integration_data?: Record<string, any>;
  assignments?: Assignment[];
  rules?: {
    drop_lowest?: number;
    drop_highest?: number;
    never_drop?: number[];
  };
}

export interface Submission {
  id: number;
  assignment_id: number;
  user_id: number;
  submitted_at?: string;
  score?: number;
  grade?: string;
  excused?: boolean;
  workflow_state: string;
  attempt?: number;
  body?: string;
  grade_matches_current_submission?: boolean;
  graded_at?: string;
  grader_id?: number;
  preview_url?: string;
  url?: string;
  user?: User;
  assignment?: Assignment;
  course?: Course;
  submission_history?: Submission[];
  submission_type?: string;
  late?: boolean;
  missing?: boolean;
  seconds_late?: number;
  entered_grade?: string;
  entered_score?: number;
  entered_at?: string;
  redo_request?: boolean;
  cached_due_date?: string;
  excused?: boolean;
  posted_at?: string;
  read_status?: string;
  redo_request?: boolean;
  workflow_state?: string;
  extra_attempts?: number;
  anonymous_id?: string;
  graded_anonymously?: boolean;
  points_deducted?: number;
  grading_period_id?: number;
  grading_period_title?: string;
  current_user_attempt?: number;
  has_originality_report?: boolean;
  has_plagiarism_tool_match?: boolean;
  has_originality_score?: boolean;
  originality_score?: number;
  originality_report_url?: string;
  originality_report_file_id?: number;
  turnitin_data?: Record<string, any>;
  vericite_data?: Record<string, any>;
  media_comment?: {
    media_id: string;
    media_type: string;
    display_name?: string;
  };
  attachments?: File[];
  submission_comments?: SubmissionComment[];
}

export interface SubmissionComment {
  id: number;
  author_id: number;
  author_name: string;
  author?: User;
  comment: string;
  created_at: string;
  edited_at?: string;
  media_comment?: {
    media_id: string;
    media_type: string;
    display_name?: string;
    url?: string;
  };
  attachments?: File[];
}

export interface File {
  id: number;
  uuid: string;
  folder_id?: number;
  display_name: string;
  filename: string;
  content_type: string;
  url?: string;
  size: number;
  created_at: string;
  updated_at: string;
  unlock_at?: string;
  locked?: boolean;
  hidden?: boolean;
  lock_at?: string;
  hidden_for_user?: boolean;
  thumbnail_url?: string;
  modified_at: string;
  mime_class: string;
  media_entry_id?: string;
  locked_for_user?: boolean;
  preview_url?: string;
}

export interface Page {
  url: string;
  title: string;
  created_at: string;
  updated_at: string;
  hide_from_students?: boolean;
  editing_roles?: string;
  last_edited_by?: User;
  published?: boolean;
  front_page?: boolean;
  locked_for_user?: boolean;
  body?: string;
  page_id?: number;
  published_at?: string;
  todo_date?: string;
  publish_at?: string;
  unpublish_at?: string;
}

export interface Module {
  id: number;
  workflow_state: string;
  position?: number;
  name: string;
  unlock_at?: string;
  require_sequential_progress?: boolean;
  prerequisite_module_ids?: number[];
  items_count?: number;
  items_url?: string;
  items?: ModuleItem[];
  state?: string;
  completed_at?: string;
  publish_final_grade?: boolean;
  published?: boolean;
}

export interface ModuleItem {
  id: number;
  module_id: number;
  position: number;
  title: string;
  indent: number;
  type: string;
  content_id?: number;
  html_url: string;
  url?: string;
  page_url?: string;
  external_url?: string;
  new_tab?: boolean;
  completion_requirement?: {
    type: string;
    min_score?: number;
    completed?: boolean;
  };
  content_details?: {
    points_possible?: number;
    due_at?: string;
    unlock_at?: string;
    lock_at?: string;
  };
  mastery_paths?: {
    locked?: boolean;
    assignment_sets?: Array<{
      position: number;
      assignments: Array<{
        id: number;
        name: string;
        points_possible: number;
      }>;
    }>;
  };
}

export interface Quiz {
  id: number;
  title: string;
  html_url: string;
  mobile_url: string;
  preview_url?: string;
  description?: string;
  quiz_type: string;
  assignment_group_id?: number;
  time_limit?: number;
  shuffle_answers?: boolean;
  hide_results?: string;
  show_correct_answers?: boolean;
  show_correct_answers_at?: string;
  hide_correct_answers_at?: string;
  show_correct_answers_last_attempt?: boolean;
  show_correct_answers_after?: string;
  allowed_attempts: number;
  scoring_policy?: string;
  one_question_at_a_time?: boolean;
  cant_go_back?: boolean;
  access_code?: string;
  ip_filter?: string;
  due_at?: string;
  lock_at?: string;
  unlock_at?: string;
  published?: boolean;
  unpublishable?: boolean;
  locked_for_user?: boolean;
  lock_info?: {
    asset_string: string;
    unlock_at?: string;
    lock_at?: string;
    context_module?: string;
    manually_locked?: boolean;
  };
  lock_explanation?: string;
  quiz_extensions_url?: string;
  permissions?: {
    read?: boolean;
    submit?: boolean;
    create?: boolean;
    manage?: boolean;
    read_statistics?: boolean;
    review_grades?: boolean;
    update?: boolean;
  };
  all_dates?: Array<{
    due_at?: string;
    unlock_at?: string;
    lock_at?: string;
  }>;
  version_number?: number;
  question_count?: number;
  question_types?: string[];
  course_id: number;
  assignment_id?: number;
  one_time_results?: boolean;
  only_visible_to_overrides?: boolean;
  assignment?: Assignment;
  require_lockdown_browser?: boolean;
  require_lockdown_browser_for_results?: boolean;
  require_lockdown_browser_monitor?: boolean;
  lockdown_browser_monitor_data?: string;
  important_dates?: boolean;
}

export interface DiscussionTopic {
  id: number;
  title: string;
  message: string;
  html_url: string;
  posted_at: string;
  last_reply_at?: string;
  require_initial_post?: boolean;
  user_can_see_posts?: boolean;
  discussion_subentry_count: number;
  read_state?: string;
  unread_count?: number;
  subscribed?: boolean;
  subscription_hold?: string;
  assignment_id?: number;
  delayed_post_at?: string;
  published?: boolean;
  lock_at?: string;
  locked?: boolean;
  pinned?: boolean;
  locked_for_user?: boolean;
  lock_info?: {
    asset_string: string;
    unlock_at?: string;
    lock_at?: string;
    context_module?: string;
    manually_locked?: boolean;
  };
  lock_explanation?: string;
  user_name?: string;
  topic_children?: number[];
  group_topic_children?: Array<{
    id: number;
    group_id: number;
  }>;
  root_topic_id?: number;
  podcast_url?: string;
  podcast_has_student_posts?: boolean;
  type?: string;
  group_category_id?: number;
  attachments?: File[];
  permissions?: {
    attach?: boolean;
  };
  allow_rating?: boolean;
  only_graders_can_rate?: boolean;
  sort_by_rating?: boolean;
  is_section_specific?: boolean;
  course_id?: number;
  assignment?: Assignment;
  user?: User;
  discussion_type?: string;
  context_code?: string;
  position?: number;
  todo_date?: string;
}

export interface DiscussionEntry {
  id: number;
  user_id: number;
  user_name: string;
  message: string;
  created_at: string;
  updated_at?: string;
  editor_id?: number;
  deleted?: boolean;
  rating_count?: number;
  rating_sum?: number;
  parent_id?: number;
  replies?: DiscussionEntry[];
  attachment?: File;
  read_state?: string;
  forced_read_state?: boolean;
  user?: User;
}

export interface CalendarEvent {
  id: string;
  title: string;
  start_at: string;
  end_at?: string;
  description?: string;
  location_name?: string;
  location_address?: string;
  context_code: string;
  effective_context_code?: string;
  all_context_codes?: string;
  workflow_state: string;
  hidden?: boolean;
  parent_event_id?: string;
  child_events_count?: number;
  child_events?: CalendarEvent[];
  url?: string;
  html_url?: string;
  all_day_date?: string;
  all_day?: boolean;
  created_at: string;
  updated_at: string;
  user?: User;
  appointment_group_id?: number;
  appointment_group_url?: string;
  can_edit?: boolean;
  participants_per_appointment?: number;
  available_slots?: number;
  participant_type?: string;
  participant_visibility?: string;
  participant_count?: number;
  reserved?: boolean;
  reserved_by?: User;
  comments?: string;
  group?: Group;
  series_uuid?: string;
  series_head?: boolean;
}

export interface Group {
  id: number;
  name: string;
  description?: string;
  is_public?: boolean;
  followed_by_user?: boolean;
  join_level?: string;
  members_count?: number;
  avatar_url?: string;
  context_type: string;
  course_id?: number;
  account_id?: number;
  role?: string;
  group_category_id?: number;
  sis_group_id?: string;
  sis_import_id?: number;
  storage_quota_mb?: number;
  permissions?: {
    create_discussion_topic?: boolean;
    create_announcement?: boolean;
  };
  users?: User[];
  leader?: User;
  html_url?: string;
}

export interface Collaboration {
  id: number;
  collaboration_type: string;
  document_id?: string;
  user_id: number;
  context_id: number;
  context_type: string;
  url?: string;
  created_at: string;
  updated_at: string;
  description?: string;
  title: string;
  type: string;
  update_url?: string;
  user_name?: string;
  user?: User;
  context_name?: string;
}

export interface Conference {
  id: number;
  conference_type: string;
  conference_key: string;
  description?: string;
  duration?: number;
  ended_at?: string;
  started_at?: string;
  title: string;
  users?: number[];
  has_advanced_settings?: boolean;
  long_running?: boolean;
  user_settings?: {
    record?: boolean;
  };
  recordings?: Array<{
    duration_minutes?: number;
    title?: string;
    created_at?: string;
    updated_at?: string;
    playback_url?: string;
  }>;
  join_url?: string;
  context_type: string;
  context_id: number;
}

export interface Announcement {
  id: number;
  title: string;
  message: string;
  posted_at: string;
  delayed_post_at?: string;
  context_code: string;
  url?: string;
  html_url?: string;
  author?: User;
  read_state?: string;
  unread_count?: number;
  locked?: boolean;
  pinned?: boolean;
  course_id?: number;
  group_id?: number;
}

export interface AppointmentGroup {
  id: number;
  title: string;
  description?: string;
  location_name?: string;
  location_address?: string;
  participant_count?: number;
  participant_visibility?: string;
  participant_type: string;
  participants_per_appointment?: number;
  min_appointments_per_participant?: number;
  max_appointments_per_participant?: number;
  new_appointments?: Array<{
    id?: number;
    start_at: string;
    end_at: string;
  }>;
  appointments?: Array<{
    id: number;
    start_at: string;
    end_at: string;
    reserved?: boolean;
    reserved_by?: User;
  }>;
  appointments_count?: number;
  reserved_times?: Array<{
    id: number;
    start_at: string;
    end_at: string;
  }>;
  context_codes: string[];
  sub_context_codes?: string[];
  workflow_state: string;
  requiring_action?: boolean;
  url?: string;
  html_url?: string;
  created_at: string;
  updated_at: string;
  end_at?: string;
  start_at?: string;
  allow_observer_signup?: boolean;
}

export interface AccountCalendar {
  id: number;
  name: string;
  parent_account_id?: number;
  root_account_id: number;
  visible: boolean;
  auto_subscribe: boolean;
  sub_account_count?: number;
  asset_string: string;
  type: string;
  calendar_event_url?: string;
  can_create_calendar_events?: boolean;
  create_calendar_event_url?: string;
  new_calendar_event_url?: string;
  is_hidden?: boolean;
  calendar_id?: string;
  url?: string;
  edit_link?: string;
  account_id?: number;
}

export interface Rubric {
  id: string;
  title?: string;
  context_id?: number;
  context_type?: string;
  points_possible?: number;
  reusable?: boolean;
  read_only?: boolean;
  free_form_criterion_comments?: boolean;
  hide_score_total?: boolean;
  data?: Array<{
    id: string;
    description?: string;
    long_description?: string;
    points?: number;
    criterion_use_range?: boolean;
    ratings?: Array<{
      id: string;
      description?: string;
      long_description?: string;
      points?: number;
    }>;
  }>;
}

export interface Section {
  id: number;
  name: string;
  sis_section_id?: string;
  integration_id?: string;
  sis_import_id?: number;
  course_id: number;
  sis_course_id?: string;
  start_at?: string;
  end_at?: string;
  restrict_enrollments_to_section_dates?: boolean;
  nonxlist_course_id?: number;
  total_students?: number;
}

export interface BlueprintCourse {
  id: number;
  course_id: number;
  blueprint_restrictions?: {
    content?: boolean;
    points?: boolean;
    due_dates?: boolean;
    availability_dates?: boolean;
  };
  blueprint_restrictions_by_object_type?: Record<string, any>;
  use_blueprint_restrictions_by_object_type?: boolean;
  last_sync?: string;
  last_sync_at?: string;
  last_export_completed_at?: string;
  associated_course_count?: number;
}

export interface AccessToken {
  id: number;
  created_at: string;
  expires_at?: string;
  workflow_state: string;
  remember_access?: boolean;
  scopes?: string[];
  real_user_id?: number;
  token?: string;
  token_hint?: string;
  user_id: number;
  purpose?: string;
  app_name?: string;
  can_manually_regenerate?: boolean;
}

export interface BlueprintTemplate {
  id: number;
  course_id: number;
  last_export_completed_at?: string;
  last_import_completed_at?: string;
  associated_course_count?: number;
  latest_migration?: BlueprintMigration;
}

export interface BlueprintSubscription {
  id: number;
  template_id: number;
  blueprint_course: BlueprintCourse;
}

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

export interface BlueprintImport {
  id: number;
  template_id: number;
  migration_id: number;
  state: string;
  subscription_id?: number;
}

export interface ExternalFeed {
  id: number;
  display_name: string;
  url: string;
  header_match?: string;
  created_at: string;
  verbosity: string;
}

