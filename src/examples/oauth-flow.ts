// Interactive OAuth2 Flow Example for Canvas API

import * as dotenv from 'dotenv';
import * as readline from 'readline';
import * as http from 'http';
import * as url from 'url';
import { CanvasOAuth } from '../utils/oauth';
import { TokenStorage } from '../utils/token-storage';
import { CanvasClient } from '../client/CanvasClient';
import { StoredToken } from '../types/oauth';

// Load environment variables
dotenv.config();

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function question(query: string): Promise<string> {
  return new Promise((resolve) => rl.question(query, resolve));
}

async function startCallbackServer(
  port: number,
  expectedState: string
): Promise<{ code: string; state: string }> {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      if (!req.url) {
        res.writeHead(400);
        res.end('Bad Request');
        return;
      }

      const parsedUrl = url.parse(req.url, true);
      const pathname = parsedUrl.pathname;

      if (pathname === '/callback' || pathname === '/oauth/callback') {
        const code = parsedUrl.query.code as string;
        const state = parsedUrl.query.state as string;
        const error = parsedUrl.query.error as string;
        const errorDescription = parsedUrl.query.error_description as string;

        if (error) {
          res.writeHead(400, { 'Content-Type': 'text/html' });
          res.end(`
            <html>
              <body>
                <h1>Authorization Error</h1>
                <p>Error: ${error}</p>
                ${errorDescription ? `<p>Description: ${errorDescription}</p>` : ''}
                <p>You can close this window.</p>
              </body>
            </html>
          `);
          server.close();
          reject(new Error(`OAuth error: ${error} - ${errorDescription || ''}`));
          return;
        }

        if (!code) {
          res.writeHead(400, { 'Content-Type': 'text/html' });
          res.end(`
            <html>
              <body>
                <h1>Missing Authorization Code</h1>
                <p>No authorization code received. Please try again.</p>
                <p>You can close this window.</p>
              </body>
            </html>
          `);
          server.close();
          reject(new Error('No authorization code received'));
          return;
        }

        // Verify state matches
        if (state !== expectedState) {
          res.writeHead(400, { 'Content-Type': 'text/html' });
          res.end(`
            <html>
              <body>
                <h1>State Mismatch</h1>
                <p>Security check failed. Please try again.</p>
                <p>You can close this window.</p>
              </body>
            </html>
          `);
          server.close();
          reject(new Error('State mismatch - possible CSRF attack'));
          return;
        }

        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
          <html>
            <body>
              <h1>Authorization Successful!</h1>
              <p>You have successfully authorized the application.</p>
              <p>You can close this window and return to the terminal.</p>
            </body>
          </html>
        `);

        server.close();
        resolve({ code, state });
      } else {
        res.writeHead(404);
        res.end('Not Found');
      }
    });

    server.listen(port, () => {
      console.log(`\n✅ Callback server listening on http://localhost:${port}`);
    });

    // Timeout after 5 minutes
    setTimeout(() => {
      server.close();
      reject(new Error('Authorization timeout - no response received'));
    }, 5 * 60 * 1000);
  });
}

async function oauthFlow() {
  try {
    console.log('Canvas OAuth2 Integration Flow\n');
    console.log('='.repeat(60));

    // Check for required configuration
    const apiUrl = process.env.CANVAS_API_URL;
    const clientId = process.env.CANVAS_CLIENT_ID;
    const clientSecret = process.env.CANVAS_CLIENT_SECRET;
    const redirectUri = process.env.CANVAS_REDIRECT_URI || 'http://localhost:3000/callback';

    if (!apiUrl || !clientId || !clientSecret) {
      console.error('\n❌ Missing required OAuth2 configuration!');
      console.error('\nPlease set the following in your .env file:');
      console.error('  CANVAS_API_URL=https://your-canvas-instance.instructure.com');
      console.error('  CANVAS_CLIENT_ID=your-client-id');
      console.error('  CANVAS_CLIENT_SECRET=your-client-secret');
      console.error('  CANVAS_REDIRECT_URI=http://localhost:3000/callback (optional)');
      console.error('\n💡 You need to obtain these credentials from your Canvas administrator.');
      console.error('   They need to create a Developer Key in Canvas and provide you with:');
      console.error('   - Client ID');
      console.error('   - Client Secret');
      console.error('   - Configure the Redirect URI to match your application');
      process.exit(1);
    }

    // Initialize OAuth helper
    const oauth = new CanvasOAuth({
      apiUrl,
      clientId,
      clientSecret,
      redirectUri,
    });

    // Initialize token storage
    const tokenStorage = new TokenStorage(oauth);

    // Check if we already have a token
    const existingToken = await tokenStorage.loadToken();
    if (existingToken) {
      console.log('\n📋 Found existing token in storage.');
      const useExisting = await question('Do you want to use the existing token? (y/n): ');
      if (useExisting.toLowerCase() === 'y') {
        // Check if token needs refresh
        try {
          const validToken = await tokenStorage.refreshTokenIfNeeded(existingToken);
          console.log('✅ Using existing token');
          
          // Test the token
          const canvas = new CanvasClient({
            apiUrl,
            oauthToken: validToken.access_token,
          });

          console.log('\n🧪 Testing token with API...');
          const courses = await canvas.courses.list({ per_page: 1 });
          console.log('✅ Token is valid! Successfully connected to Canvas API.');
          console.log(`   Found ${courses.length} course(s)`);
          return;
        } catch (error: any) {
          console.log('❌ Existing token is invalid or expired. Starting new OAuth flow...\n');
        }
      }
    }

    // Step 1: Generate authorization URL
    console.log('\n📝 Step 1: Generating authorization URL...');
    const state = oauth.generateState();
    const authUrl = oauth.getAuthorizationUrl({
      state,
      purpose: 'Canvas API Integration',
    });

    console.log('\n🔗 Authorization URL:');
    console.log(authUrl);
    console.log('\n📋 Instructions:');
    console.log('1. Copy the URL above and open it in your browser');
    console.log('2. Log in to Canvas (if not already logged in)');
    console.log('3. Authorize the application');
    console.log('4. You will be redirected back to this application');

    // Try to open browser automatically (optional)
    try {
      const { exec } = require('child_process');
      const platform = process.platform;
      let command: string;

      if (platform === 'darwin') {
        command = `open "${authUrl}"`;
      } else if (platform === 'win32') {
        command = `start "${authUrl}"`;
      } else {
        command = `xdg-open "${authUrl}"`;
      }

      exec(command, (error: any) => {
        if (error) {
          console.log('\n⚠️  Could not open browser automatically. Please open the URL manually.');
        } else {
          console.log('\n🌐 Opening browser...');
        }
      });
    } catch (error) {
      console.log('\n⚠️  Could not open browser automatically. Please open the URL manually.');
    }

    // Step 2: Start callback server
    console.log('\n⏳ Waiting for authorization...');
    const port = new URL(redirectUri).port || 3000;

    let callbackResult: { code: string; state: string };
    try {
      callbackResult = await startCallbackServer(parseInt(port.toString(), 10), state);
    } catch (error: any) {
      // Alternative: manual code entry
      console.log('\n⚠️  Callback server failed or timed out.');
      console.log('You can manually enter the authorization code:');
      const manualCode = await question('\nEnter the authorization code from the redirect URL: ');
      callbackResult = { code: manualCode, state };
    }

    // Step 3: Exchange code for token
    console.log('\n🔄 Step 2: Exchanging authorization code for access token...');
    const tokenResponse = await oauth.exchangeCodeForToken(
      callbackResult.code,
      callbackResult.state
    );

    console.log('✅ Successfully obtained access token!');
    console.log(`   Token Type: ${tokenResponse.token_type}`);
    if (tokenResponse.user) {
      console.log(`   User: ${tokenResponse.user.name} (ID: ${tokenResponse.user.id})`);
    }
    if (tokenResponse.expires_in) {
      console.log(`   Expires in: ${tokenResponse.expires_in} seconds`);
    }

    // Step 4: Save token
    console.log('\n💾 Step 3: Saving token...');
    const storedToken: StoredToken = {
      access_token: tokenResponse.access_token,
      refresh_token: tokenResponse.refresh_token,
      expires_at: oauth.calculateExpiration(tokenResponse.expires_in),
      token_type: tokenResponse.token_type,
      user: tokenResponse.user,
      scope: tokenResponse.scope,
      canvas_region: tokenResponse.canvas_region,
    };

    await tokenStorage.saveToken(storedToken);
    console.log('✅ Token saved successfully!');

    // Step 5: Test the token
    console.log('\n🧪 Step 4: Testing token with Canvas API...');
    const canvas = new CanvasClient({
      apiUrl,
      oauthToken: tokenResponse.access_token,
    });

    try {
      const courses = await canvas.courses.list({ per_page: 5 });
      console.log('✅ API connection successful!');
      console.log(`   Found ${courses.length} course(s)`);
      if (courses.length > 0) {
        console.log(`   Example: ${courses[0].name} (${courses[0].course_code})`);
      }

      // Get user info
      const self = await canvas.users.get('self');
      console.log(`   Authenticated as: ${self.name} (${self.email || 'N/A'})`);
    } catch (error: any) {
      console.error('❌ API test failed:', error.message);
      throw error;
    }

    console.log('\n' + '='.repeat(60));
    console.log('✅ OAuth2 flow completed successfully!');
    console.log('\n💡 Your application is now authorized and ready to use.');
    console.log('   The token has been saved and will be used automatically.');
    console.log('   It will be refreshed automatically when it expires.');

    if (tokenResponse.refresh_token) {
      console.log('\n📝 Token Information:');
      console.log(`   Access Token: ${tokenResponse.access_token.substring(0, 20)}...`);
      console.log(`   Refresh Token: ${tokenResponse.refresh_token.substring(0, 20)}...`);
      console.log(`   Expires At: ${storedToken.expires_at ? new Date(storedToken.expires_at).toLocaleString() : 'Never'}`);
    }

  } catch (error: any) {
    console.error('\n❌ OAuth flow failed:', error.message);
    if (error.response) {
      console.error('   Status:', error.response.status);
      console.error('   Response:', JSON.stringify(error.response.data, null, 2));
    }
    process.exit(1);
  } finally {
    rl.close();
  }
}

// Run the OAuth flow
if (require.main === module) {
  oauthFlow().catch(console.error);
}

