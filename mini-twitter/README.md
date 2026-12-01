# Mini-Twitter (React + Express)

This project has a React frontend and a local Express backend.

## 1. Install dependencies

Open a terminal in this `mini-twitter` folder and run:

```bash
npm install
```

## 2. Start the backend

Open a terminal in the `mini-twitter` folder and run:

```bash
npm run server
```

The backend runs at `http://localhost:3000`.

## 3. Start the frontend

Keep the backend terminal running. Open a second terminal in the same `mini-twitter` folder and run:

```bash
npm run dev
```

Open the Vite URL shown in the terminal (usually `http://localhost:5173`).

## API endpoints

- `GET /posts` - get all posts
- `GET /posts/:id` - get one post
- `PUT /posts/:id` - update a post (`{ "name": "...", "content": "..." }`)
- `DELETE /posts/:id` - delete a post and its comments
- `POST /posts` - create a post (`{ "name": "...", "content": "..." }`)
- `GET /posts/:id/comments` - get comments for a post
- `POST /posts/:id/comments` - add a comment (`{ "comment": "..." }`)

## Notes

- The backend uses JavaScript arrays as storage, as in Lab 8. Data is in memory, so it resets when the backend server restarts.
- `cors()` allows the frontend (port 5173) to send requests to the backend (port 3000).
- `express.json()` parses JSON request bodies so they can be accessed through `req.body`.
