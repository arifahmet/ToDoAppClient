# To-Do App Client

A React single-page client for managing to-do lists and their items. Users can create an account, sign in, create lists, add items, and mark items as complete.

## Requirements

- Node.js and npm
- The To-Do API service running locally at `http://localhost:5000/api` (the default configured endpoint)

## Run locally

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The development server supports hot reloading.

## API configuration

The API base URL is defined by `API_BASE_URL` in `src/constants/index.js`. Update it to match the URL of your API service when it is not available at the default local address.

## Available scripts

- `npm start` — start the development server
- `npm run build` — create a production build in `build/`
- `npm test` — run the test runner
- `npm run eject` — expose the Create React App configuration (one-way operation)

## Tech stack

React, React Router, and Ant Design.