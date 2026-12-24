# React Blog App

A multi-page blog app built for Dev Bootcamp Session 4: Hooks, Routing and Forms.

## Features

- Shared navigation with the active link highlighted
- Post list loaded from an API, with loading, error and empty states
- Post detail page that works when opened directly
- Controlled form with per-field validation
- Responsive design for mobile and desktop

## Routes

| Path         | Page          |
| ------------ | ------------- |
| `/`          | Post list     |
| `/posts/:id` | Post detail   |
| `/new`       | New post form |
| `/about`     | About         |
| `*`          | 404 page      |

## Built With

- React
- React Router
- Vite
- CSS
- [DummyJSON](https://dummyjson.com) API

## Run Locally

```bash
npm install
npm run dev
```

## Note

New posts are kept in memory, so they disappear after a page refresh.

## Live Demo

https://react-blog-app-six-opal.vercel.app/
