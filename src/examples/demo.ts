// Demo application showcasing Canvas API usage

import * as dotenv from 'dotenv';
import { CanvasClient } from '../client/CanvasClient';

// Load environment variables
dotenv.config();

async function main() {
  // Initialize Canvas client
  const canvas = new CanvasClient({
    apiUrl: process.env.CANVAS_API_URL || '',
    apiToken: process.env.CANVAS_API_TOKEN || '',
  });

  try {
    console.log('Canvas API Integration Demo\n');
    console.log('='.repeat(50));

    // 1. Accounts API
    console.log('\n1. Accounts API');
    console.log('-'.repeat(50));
    try {
      const accounts = await canvas.accounts.list({ per_page: 5 });
      console.log(`Found ${accounts.length} accounts`);
      if (accounts.length > 0) {
        console.log(`First account: ${accounts[0].name} (ID: ${accounts[0].id})`);
      }
    } catch (error) {
      console.error('Error fetching accounts:', error);
    }

    // 2. Courses API
    console.log('\n2. Courses API');
    console.log('-'.repeat(50));
    try {
      const courses = await canvas.courses.list({ per_page: 5 });
      console.log(`Found ${courses.length} courses`);
      if (courses.length > 0) {
        const course = courses[0];
        console.log(`First course: ${course.name} (ID: ${course.id})`);
        console.log(`  Course Code: ${course.course_code}`);
        console.log(`  Workflow State: ${course.workflow_state}`);

        // Get course details
        const courseDetails = await canvas.courses.get(course.id);
        console.log(`  Total Students: ${courseDetails.total_students || 'N/A'}`);
      }
    } catch (error) {
      console.error('Error fetching courses:', error);
    }

    // 3. Assignments API
    console.log('\n3. Assignments API');
    console.log('-'.repeat(50));
    try {
      const courses = await canvas.courses.list({ per_page: 1 });
      if (courses.length > 0) {
        const courseId = courses[0].id;
        const assignments = await canvas.assignments.list(courseId, { per_page: 5 });
        console.log(`Found ${assignments.length} assignments in course ${courseId}`);
        if (assignments.length > 0) {
          const assignment = assignments[0];
          console.log(`First assignment: ${assignment.name} (ID: ${assignment.id})`);
          console.log(`  Points Possible: ${assignment.points_possible || 'N/A'}`);
          console.log(`  Due Date: ${assignment.due_at || 'N/A'}`);

          // Get assignment groups
          const assignmentGroups = await canvas.assignments.listGroups(courseId);
          console.log(`  Assignment Groups: ${assignmentGroups.length}`);
        }
      }
    } catch (error) {
      console.error('Error fetching assignments:', error);
    }

    // 4. Users & Enrollments API
    console.log('\n4. Users & Enrollments API');
    console.log('-'.repeat(50));
    try {
      const courses = await canvas.courses.list({ per_page: 1 });
      if (courses.length > 0) {
        const courseId = courses[0].id;
        const users = await canvas.users.listInCourse(courseId, { per_page: 5 });
        console.log(`Found ${users.length} users in course ${courseId}`);
        if (users.length > 0) {
          console.log(`First user: ${users[0].name} (ID: ${users[0].id})`);

          // Get enrollments
          const enrollments = await canvas.users.listEnrollments(courseId, { per_page: 5 });
          console.log(`  Enrollments: ${enrollments.length}`);
        }
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    }

    // 5. Submissions API
    console.log('\n5. Submissions API');
    console.log('-'.repeat(50));
    try {
      const courses = await canvas.courses.list({ per_page: 1 });
      if (courses.length > 0) {
        const courseId = courses[0].id;
        const assignments = await canvas.assignments.list(courseId, { per_page: 1 });
        if (assignments.length > 0) {
          const assignmentId = assignments[0].id;
          const submissions = await canvas.submissions.list(courseId, assignmentId, {
            per_page: 5,
          });
          console.log(
            `Found ${submissions.length} submissions for assignment ${assignmentId}`
          );
          if (submissions.length > 0) {
            const submission = submissions[0];
            console.log(`First submission: ID ${submission.id}`);
            console.log(`  Workflow State: ${submission.workflow_state}`);
            console.log(`  Score: ${submission.score || 'N/A'}`);
          }
        }
      }
    } catch (error) {
      console.error('Error fetching submissions:', error);
    }

    // 6. Analytics API
    console.log('\n6. Analytics API');
    console.log('-'.repeat(50));
    try {
      const courses = await canvas.courses.list({ per_page: 1 });
      if (courses.length > 0) {
        const courseId = courses[0].id;
        const participation = await canvas.analytics.getCourseParticipation(courseId);
        console.log(`Course participation data: ${participation.length} data points`);
      }
    } catch (error) {
      console.error('Error fetching analytics:', error);
    }

    // 7. Announcements API
    console.log('\n7. Announcements API');
    console.log('-'.repeat(50));
    try {
      const courses = await canvas.courses.list({ per_page: 1 });
      if (courses.length > 0) {
        const courseId = courses[0].id;
        const announcements = await canvas.announcements.list({
          context_codes: [`course_${courseId}`],
          per_page: 5,
        });
        console.log(`Found ${announcements.length} announcements`);
      }
    } catch (error) {
      console.error('Error fetching announcements:', error);
    }

    // 8. Files API
    console.log('\n8. Files API');
    console.log('-'.repeat(50));
    try {
      const courses = await canvas.courses.list({ per_page: 1 });
      if (courses.length > 0) {
        const courseId = courses[0].id;
        const files = await canvas.files.list('courses', courseId, { per_page: 5 });
        console.log(`Found ${files.length} files in course ${courseId}`);
      }
    } catch (error) {
      console.error('Error fetching files:', error);
    }

    // 9. Pages API
    console.log('\n9. Pages API');
    console.log('-'.repeat(50));
    try {
      const courses = await canvas.courses.list({ per_page: 1 });
      if (courses.length > 0) {
        const courseId = courses[0].id;
        const pages = await canvas.pages.list('courses', courseId, { per_page: 5 });
        console.log(`Found ${pages.length} pages in course ${courseId}`);
      }
    } catch (error) {
      console.error('Error fetching pages:', error);
    }

    // 10. Modules API
    console.log('\n10. Modules API');
    console.log('-'.repeat(50));
    try {
      const courses = await canvas.courses.list({ per_page: 1 });
      if (courses.length > 0) {
        const courseId = courses[0].id;
        const modules = await canvas.modules.list(courseId, { per_page: 5 });
        console.log(`Found ${modules.length} modules in course ${courseId}`);
        if (modules.length > 0) {
          const moduleItems = await canvas.modules.listItems(courseId, modules[0].id);
          console.log(`  Module items in first module: ${moduleItems.length}`);
        }
      }
    } catch (error) {
      console.error('Error fetching modules:', error);
    }

    // 11. Quizzes API
    console.log('\n11. Quizzes API');
    console.log('-'.repeat(50));
    try {
      const courses = await canvas.courses.list({ per_page: 1 });
      if (courses.length > 0) {
        const courseId = courses[0].id;
        const quizzes = await canvas.quizzes.list(courseId, { per_page: 5 });
        console.log(`Found ${quizzes.length} quizzes in course ${courseId}`);
      }
    } catch (error) {
      console.error('Error fetching quizzes:', error);
    }

    // 12. Discussions API
    console.log('\n12. Discussions API');
    console.log('-'.repeat(50));
    try {
      const courses = await canvas.courses.list({ per_page: 1 });
      if (courses.length > 0) {
        const courseId = courses[0].id;
        const discussions = await canvas.discussions.list('courses', courseId, {
          per_page: 5,
        });
        console.log(`Found ${discussions.length} discussions in course ${courseId}`);
      }
    } catch (error) {
      console.error('Error fetching discussions:', error);
    }

    // 13. Calendar Events API
    console.log('\n13. Calendar Events API');
    console.log('-'.repeat(50));
    try {
      const events = await canvas.calendarEvents.list({ per_page: 5 });
      console.log(`Found ${events.length} calendar events`);
    } catch (error) {
      console.error('Error fetching calendar events:', error);
    }

    // 14. Groups API
    console.log('\n14. Groups API');
    console.log('-'.repeat(50));
    try {
      const courses = await canvas.courses.list({ per_page: 1 });
      if (courses.length > 0) {
        const courseId = courses[0].id;
        const groups = await canvas.groups.list('courses', courseId, { per_page: 5 });
        console.log(`Found ${groups.length} groups in course ${courseId}`);
      }
    } catch (error) {
      console.error('Error fetching groups:', error);
    }

    // 15. Access Tokens API
    console.log('\n15. Access Tokens API');
    console.log('-'.repeat(50));
    try {
      // Note: This requires a user ID - using self as example
      const userGeneratedTokens = await canvas.accessTokens.listUserGeneratedTokens('self', {
        per_page: 5,
      });
      console.log(`Found ${userGeneratedTokens.length} user-generated tokens`);
    } catch (error) {
      console.error('Error fetching access tokens:', error);
    }

    console.log('\n' + '='.repeat(50));
    console.log('Demo completed successfully!');
  } catch (error) {
    console.error('Demo error:', error);
    process.exit(1);
  }
}

// Run the demo
if (require.main === module) {
  main().catch(console.error);
}

