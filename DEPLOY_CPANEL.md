# Deploying DesignRoast.ai to cPanel

Since this application uses **API Routes** (for roasting and fixing) and **Server-Side Logic**, it cannot be deployed as a static site. You must have a cPanel hosting plan that supports **Node.js**.

## Prerequisites

1.  **cPanel Access**: Your hosting provider must support "Setup Node.js App" (CloudLinux).
2.  **Node.js Version**: Ensure your host supports Node.js 18 or 20.
3.  **Domain/Subdomain**: Pointed to your cPanel account.

## Step 1: Prepare the Application

1.  Open `next.config.mjs` and ensure it is configured for standalone output (I will do this for you):
    ```javascript
    const nextConfig = {
      output: "standalone",
    };
    export default nextConfig;
    ```

2.  Build the project locally to verify it works:
    ```bash
    npm run build
    ```

## Step 2: Upload to cPanel

1.  Log in to cPanel and go to **File Manager**.
2.  Create a folder for your app (e.g., `design-roast`).
3.  Upload the following files/folders from your local project:
    - `.next/standalone` (This contains the built app)
    - `.next/static` (Copy this folder to `design-roast/.next/static`)
    - `public` (Copy this folder to `design-roast/public`)
    - `package.json`
    - `.env.local` (or create it on the server)

    *Note: The `standalone` folder is a minimized version of your app. You need to move its contents to the root of your `design-roast` folder or structure it so `server.js` is accessible.*

    **Simpler Method (Recommended):**
    Upload your *entire* project source code (excluding `node_modules` and `.next`) to cPanel, and let cPanel build it.
    1.  Zip your project (excluding `node_modules`, `.next`, `.git`).
    2.  Upload and extract to `design-roast` folder.

## Step 3: Configure Node.js in cPanel

1.  Go to **"Setup Node.js App"** in cPanel.
2.  Click **"Create Application"**.
3.  **Node.js Version**: Select v18 or v20.
4.  **Application Mode**: Production.
5.  **Application Root**: `design-roast` (the folder you created).
6.  **Application URL**: Select your domain (e.g., `roast.codevaly.com`).
7.  **Application Startup File**: `server.js` (if using standalone) or `npm run start` (if building on server).
    - *If building on server*: Leave it as `app.js` initially, we will change it.
8.  Click **Create**.

## Step 4: Install Dependencies & Build (If uploading source)

1.  In the Node.js App page, click **"Run NPM Install"**.
2.  Once installed, you can try to run the build command via SSH or a custom script, but cPanel often struggles with Next.js builds due to memory limits.
    - **Better approach**: Build locally (`npm run build`), then upload the `.next` folder and `public` folder.
3.  Set the **Application Startup File** to: `node_modules/next/dist/bin/next` and add `start` as an argument? No, cPanel expects a file.
    - **Best approach for cPanel**: Create a custom `server.js` entry point.

### Create a `server.js` file in your cPanel root:

```javascript
const { createServer } = require('http')
const { parse } = require('url')
const next = require('next')

const dev = process.env.NODE_ENV !== 'production'
const hostname = 'localhost'
const port = process.env.PORT || 3000
// when using middleware `hostname` and `port` must be provided below
const app = next({ dev, hostname, port })
const handle = app.getRequestHandler()

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      // Be sure to pass `true` as the second argument to `url.parse`.
      // This tells it to parse the query portion of the URL.
      const parsedUrl = parse(req.url, true)
      const { pathname, query } = parsedUrl

      if (pathname === '/a') {
        await app.render(req, res, '/a', query)
      } else if (pathname === '/b') {
        await app.render(req, res, '/b', query)
      } else {
        await handle(req, res, parsedUrl)
      }
    } catch (err) {
      console.error('Error occurred handling', req.url, err)
      res.statusCode = 500
      res.end('internal server error')
    }
  })
    .once('error', (err) => {
      console.error(err)
      process.exit(1)
    })
    .listen(port, () => {
      console.log(`> Ready on http://${hostname}:${port}`)
    })
})
```

4.  Set **Application Startup File** to `server.js`.
5.  Click **Restart**.

## Step 5: Environment Variables

1.  In the Node.js App settings, click **"Add Variable"**.
2.  Add:
    - `GEMINI_API_KEY`: ...
    - `UPSTASH_REDIS_REST_URL`: ...
    - `UPSTASH_REDIS_REST_TOKEN`: ...
3.  Click **Save**.
4.  **Restart** the application.

## Troubleshooting

- **500 Error**: Check the `stderr.log` in your application root.
- **404 Error**: Ensure your domain points to the correct folder.
- **Memory Issues**: If `npm install` fails, try uploading `node_modules` from your local machine (if OS matches) or use SSH to install.
