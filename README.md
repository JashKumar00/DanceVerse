# DanceVerse

A dance studio management application for browsing classes, managing sessions and tracking attendance.

## Explore the workflow

- Start with the [class catalog](frontend/src/pages/Classes.jsx) and [class details](frontend/src/pages/ClassDetail.jsx) to see the student experience.
- Open [class management](frontend/src/pages/ClassManagement.jsx) to review the studio controls.
- Compare the [attendance guide](ATTENDANCE_MARKING_GUIDE.md) with the [API routes](API_ROUTES.md) to see how attendance actions map to backend requests.

## Preview the React interface

With Node.js and npm installed, run these commands from the project root.

```sh
cd frontend
npm install
npm run dev
```

Open the URL printed by Vite. This starts the frontend only. Account and attendance operations also require the [backend](backend). The [frontend guide](FRONTEND_README.md) covers the interface in more detail.
