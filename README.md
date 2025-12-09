# Canvas API Integration

A comprehensive Node.js/TypeScript application that integrates all Canvas LMS API endpoints. This library provides a well-structured API client with full TypeScript support, automatic pagination handling, and comprehensive error handling.

## Features

- **Complete Endpoint Coverage**: All Canvas LMS API endpoints are implemented
- **Type-Safe**: Comprehensive TypeScript definitions for all API objects
- **Automatic Pagination**: Built-in pagination handling for all list endpoints
- **OAuth2 Authentication**: Secure authentication using Bearer tokens
- **Error Handling**: Custom error classes with retry logic for rate limiting
- **Modular Architecture**: Well-organized resource modules for easy maintenance
- **Well-Documented**: Comprehensive code documentation

## Installation

```bash
npm install
```

## Configuration

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Choose your authentication method:

### Option 1: OAuth2 (Recommended)

OAuth2 is the recommended authentication method. You'll need to obtain Developer Key credentials from your Canvas administrator.

Update `.env` with OAuth2 configuration:
```
CANVAS_API_URL=https://your-canvas-instance.instructure.com
CANVAS_CLIENT_ID=your-client-id-from-developer-key
CANVAS_CLIENT_SECRET=your-client-secret-from-developer-key
CANVAS_REDIRECT_URI=http://localhost:3000/callback
```

**Getting Developer Key Credentials:**
1. Contact your Canvas administrator
2. Ask them to create a Developer Key in Canvas:
   - Go to Admin → Developer Keys → + Developer Key → + API Key
   - Set the Redirect URI (must match `CANVAS_REDIRECT_URI` in your .env)
   - Copy the Client ID and Client Secret
3. Once you have the credentials, run the OAuth flow:
   ```bash
   npm run oauth
   ```

### Option 2: Static API Token

If you have a static API token, you can use it directly:
```
CANVAS_API_URL=https://your-canvas-instance.instructure.com
CANVAS_API_TOKEN=your-api-token-here
```

## Usage

### OAuth2 Authentication Flow

If you're using OAuth2, first complete the authorization flow:

```bash
npm run oauth
```

This will:
1. Generate an authorization URL
2. Open your browser (or display the URL)
3. Wait for you to authorize the application
4. Exchange the authorization code for an access token
5. Save the token securely

After completing the OAuth flow, your tokens will be saved and can be used automatically.

### Basic Example

#### Using OAuth2 Token

```typescript
import { CanvasClient } from './src/client/CanvasClient';
import * as dotenv from 'dotenv';

dotenv.config();

// Using OAuth token (after completing OAuth flow)
const canvas = new CanvasClient({
  apiUrl: process.env.CANVAS_API_URL!,
  oauthToken: process.env.CANVAS_OAUTH_ACCESS_TOKEN!,
});
```

#### Using Static API Token

```typescript
import { CanvasClient } from './src/client/CanvasClient';
import * as dotenv from 'dotenv';

dotenv.config();

// Using static API token
const canvas = new CanvasClient({
  apiUrl: process.env.CANVAS_API_URL!,
  apiToken: process.env.CANVAS_API_TOKEN!,
});
```

// List courses
const courses = await canvas.courses.list({ per_page: 10 });
console.log(`Found ${courses.length} courses`);

// Get a specific course
const course = await canvas.courses.get(123);
console.log(`Course: ${course.name}`);

// List assignments in a course
const assignments = await canvas.assignments.list(123, { per_page: 10 });
console.log(`Found ${assignments.length} assignments`);
```

### Available Resource Modules

The client provides access to all Canvas API resources through organized modules:

- **accounts**: Account management
- **courses**: Course operations
- **assignments**: Assignments and assignment groups
- **users**: User and enrollment management
- **submissions**: Submission and grading operations
- **analytics**: Analytics and reporting
- **announcements**: Announcements and external feeds
- **appointmentGroups**: Appointment group management
- **accountCalendars**: Account calendar operations
- **files**: File management
- **pages**: Page/wiki operations
- **modules**: Course module management
- **quizzes**: Quiz operations
- **discussions**: Discussion topics and entries
- **calendarEvents**: Calendar event management
- **collaborations**: Collaboration management
- **conferences**: Conference operations
- **groups**: Group management
- **blueprints**: Blueprint course operations
- **accessTokens**: Access token management

## Running the Demo

### OAuth2 Flow

Complete the OAuth2 authorization flow:
```bash
npm run oauth
```

### API Demo

Run the demo application that showcases usage of all major endpoints:
```bash
npm run dev
```

## Building

```bash
npm run build
```

This compiles TypeScript to JavaScript in the `dist/` directory.

## Project Structure

```
Canvas/
├── src/
│   ├── client/
│   │   ├── CanvasClient.ts          # Main API client class
│   │   ├── types/
│   │   │   ├── index.ts             # TypeScript type definitions
│   │   │   └── responses.ts         # Response type definitions
│   │   └── resources/               # Resource modules
│   ├── utils/
│   │   ├── pagination.ts            # Pagination helpers
│   │   ├── errors.ts                # Error handling
│   │   └── request.ts               # HTTP request utilities
│   └── examples/
│       └── demo.ts                  # Demo application
├── package.json
├── tsconfig.json
└── README.md
```

## API Documentation

### Accounts API

```typescript
// List accounts
const accounts = await canvas.accounts.list();

// Get single account
const account = await canvas.accounts.get(accountId);

// Get manageable accounts
const manageable = await canvas.accounts.getManageableAccounts();

// Get account permissions
const permissions = await canvas.accounts.getPermissions(accountId, ['manage_account_memberships']);
```

### Courses API

```typescript
// List courses with filters
const courses = await canvas.courses.list({
  published: true,
  search_term: 'Introduction',
  include: ['teachers', 'total_students']
});

// Create a course
const newCourse = await canvas.courses.create({
  account_id: 1,
  name: 'New Course',
  course_code: 'NEW101'
});

// Update a course
const updated = await canvas.courses.update(courseId, {
  name: 'Updated Course Name'
});
```

### Assignments API

```typescript
// List assignments
const assignments = await canvas.assignments.list(courseId, {
  include: ['submission']
});

// Create an assignment
const assignment = await canvas.assignments.create(courseId, {
  name: 'Homework 1',
  points_possible: 100,
  due_at: '2024-12-31T23:59:59Z'
});

// Set assignment extensions
await canvas.assignments.setExtensions(courseId, assignmentId, [
  { user_id: 123, extra_attempts: 2 }
]);
```

### Users & Enrollments API

```typescript
// List users in course
const users = await canvas.users.listInCourse(courseId, {
  enrollment_type: ['StudentEnrollment']
});

// Create enrollment
const enrollment = await canvas.users.createEnrollment(courseId, {
  user_id: 123,
  type: 'StudentEnrollment'
});
```

### Submissions API

```typescript
// List submissions
const submissions = await canvas.submissions.list(courseId, assignmentId);

// Get single submission
const submission = await canvas.submissions.get(courseId, assignmentId, userId);

// Grade a submission
await canvas.submissions.update(courseId, assignmentId, userId, {
  posted_grade: 'A',
  score: 95
});
```

### Analytics API

```typescript
// Get course participation data
const participation = await canvas.analytics.getCourseParticipation(courseId);

// Get course assignment data
const assignments = await canvas.analytics.getCourseAssignments(courseId);

// Get user participation
const userParticipation = await canvas.analytics.getUserParticipation(courseId, studentId);
```

## Error Handling

The library provides custom error classes for different error scenarios:

```typescript
import {
  CanvasError,
  CanvasAuthenticationError,
  CanvasNotFoundError,
  CanvasRateLimitError,
  CanvasServerError
} from './src/utils/errors';

try {
  const course = await canvas.courses.get(123);
} catch (error) {
  if (error instanceof CanvasNotFoundError) {
    console.log('Course not found');
  } else if (error instanceof CanvasAuthenticationError) {
    console.log('Authentication failed');
  } else if (error instanceof CanvasRateLimitError) {
    console.log('Rate limit exceeded - will retry automatically');
  }
}
```

## Pagination

All list endpoints support pagination:

```typescript
// Get first page
const page1 = await canvas.courses.list({ per_page: 10, page: 1 });

// The library automatically handles pagination links from responses
// For manual pagination, use the pagination parameters
```

## Rate Limiting

The library automatically handles rate limiting by:
- Detecting 429 (Too Many Requests) responses
- Reading the `Retry-After` header
- Automatically retrying the request after the specified delay

## OAuth2 Flow Details

### How OAuth2 Works

1. **Authorization Request**: Your application generates an authorization URL with your client ID
2. **User Authorization**: User visits the URL and authorizes your application
3. **Authorization Code**: Canvas redirects back with an authorization code
4. **Token Exchange**: Your application exchanges the code for an access token and refresh token
5. **API Access**: Use the access token to make API requests
6. **Token Refresh**: When the access token expires (after 1 hour), use the refresh token to get a new one

### OAuth2 Token Management

The library automatically handles:
- Token storage (saved to `.canvas-tokens.json` by default)
- Token expiration detection
- Automatic token refresh before expiration
- Secure token handling

### Manual Token Refresh

If you need to manually refresh a token:

```typescript
import { CanvasOAuth } from './src/utils/oauth';
import { TokenStorage } from './src/utils/token-storage';

const oauth = new CanvasOAuth({
  apiUrl: process.env.CANVAS_API_URL!,
  clientId: process.env.CANVAS_CLIENT_ID!,
  clientSecret: process.env.CANVAS_CLIENT_SECRET!,
  redirectUri: process.env.CANVAS_REDIRECT_URI!,
});

const tokenStorage = new TokenStorage(oauth);
const token = await tokenStorage.loadToken();

if (token && token.refresh_token) {
  const refreshed = await oauth.refreshToken(token.refresh_token);
  // Update your CanvasClient
  canvas.updateToken(refreshed.access_token);
}
```

### Revoking Tokens

To revoke an access token (e.g., on logout):

```typescript
await oauth.revokeToken(accessToken, true); // true = also expire web sessions
```

## TypeScript Support

All API objects are fully typed:

```typescript
import { Course, Assignment, User, Submission } from './src/client/types';

const course: Course = await canvas.courses.get(123);
const assignments: Assignment[] = await canvas.assignments.list(123);
```

## Troubleshooting

### OAuth2 Issues

**"Missing required OAuth2 configuration"**
- Ensure `CANVAS_CLIENT_ID`, `CANVAS_CLIENT_SECRET`, and `CANVAS_API_URL` are set in your `.env` file
- Contact your Canvas administrator to obtain Developer Key credentials

**"Redirect URI mismatch"**
- The `redirect_uri` in your `.env` must exactly match what's configured in the Developer Key
- Check with your Canvas administrator to verify the configured redirect URI

**"State mismatch"**
- This is a security feature. If you see this error, try the OAuth flow again
- The state parameter prevents CSRF attacks

**"Token expired"**
- Access tokens expire after 1 hour
- The library automatically refreshes tokens, but if you see expiration errors, check that your refresh token is valid
- Re-run the OAuth flow if the refresh token is also expired

**"Invalid client" or "Invalid grant"**
- Verify your `client_id` and `client_secret` are correct
- Ensure the Developer Key is active in Canvas
- Check that the redirect URI matches exactly

### Getting Help

If you're unable to obtain Developer Key credentials:
1. Contact your Canvas administrator
2. Explain that you need a Developer Key for OAuth2 API access
3. Provide them with your desired redirect URI (e.g., `http://localhost:3000/callback`)
4. Once they create the key, they'll provide you with the Client ID and Client Secret

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

