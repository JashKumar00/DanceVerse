# DanceVerse

DanceVerse helps studios list classes, manage enrollment and take attendance. Students browse the [catalog](frontend/src/pages/Classes.jsx). Instructors and admins use the [class roster](frontend/src/pages/ClassManagement.jsx) to mark students present, absent or excused.

## Try attendance locally

Use Node.js 22 or 24 and npm. From the project root run

```sh
npm install --prefix frontend
npm run demo --prefix frontend
```

The demo opens at [127.0.0.1:5173/demo.html](http://127.0.0.1:5173/demo.html) by default. If Vite picks another port, open /demo.html on that port.

1. Change Leo’s status to Excused and add a note.
2. Click **Save All Attendance** and check that the updated roster reloads.
3. Click **Reset demo** to restore the four fictional students.

This preview uses the same React class management screen as the application. A separate in-memory client handles reads and writes until refresh. No login, database or payment credentials are needed. The demo is only served during local development.

## Run the full app

Start a local MongoDB instance. Copy [backend/.env.example](backend/.env.example) to backend/.env and set JWT_SECRET to a fresh value generated with the following command.

```sh
node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"
```

Use a disposable development database. The development server creates demo accounts with known passwords. Keep it local and separate from deployed databases. Payment testing requires separate Razorpay test keys.

In one terminal run

```sh
npm install --prefix backend
npm start --prefix backend
```

Check [API health](http://localhost:5001/api/health) and confirm MongoDB connected in the server logs. The example sets PORT=5001 to match the Vite proxy. In a second terminal run

```sh
npm install --prefix frontend
npm run dev --prefix frontend
```

Open [the app](http://localhost:5173). See the [attendance guide](ATTENDANCE_MARKING_GUIDE.md), [API examples](API_ROUTES.md), [deployment checklist](DEPLOYMENT.md) and [contributor guide](CONTRIBUTING.md).
