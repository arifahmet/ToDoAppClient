# To-Do App Client

A React single-page client for managing to-do lists and their items. Users can create an account, sign in, create lists, add items, and mark items as complete.

## Requirements

- Node.js 22.12+, 24+, or 26+, and npm 10+
- The To-Do API service running locally at `http://localhost:5000/api` (the default configured endpoint)

## Run locally

```bash
npm install
npm start
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## API configuration

The API base URL is defined by `API_BASE_URL` in `src/constants/index.js`. Update it to match the URL of your API service when it is not available at the default local address.

## Available scripts

- `npm start` — start the development server
- `npm run build` — create a production build in `build/`
- `npm test` — run the test runner

## Tech stack

React 18, React Router 7, Ant Design 5, and Vite.