# Gym4Life

A full-stack workout tracker for building workout sessions, logging sets, and reviewing training history and consistency. The interface uses a neon gym theme with responsive layouts for desktop and mobile.

**[Live demo — gym4life.xyz](https://gym4life.xyz)**

Create an account with an email address and password to try the app. Usernames are display names and can be shared by multiple accounts.

## Screenshots

### Desktop dashboard

<img src="docs/screenshots/dashboard-desktop.png" alt="Gym4Life dashboard showing an active session and recently completed workouts" width="320" />

### Mobile workout

<img src="docs/screenshots/workout-mobile.png" alt="Mobile workout page with exercises and set controls" width="320" />

### Training progress

<img src="docs/screenshots/progress-desktop.png" alt="Training progress showing daily workout duration and the current streak" width="320" />

## Features

- **Workout logging:** Start a session, add exercises, record weights and reps, write notes, and finish the workout.
- **Exercise library:** Browse and search common exercises, filter by muscle group, and view photos and descriptions.
- **Muscle visualization:** See the primary and secondary muscles targeted by the exercises in a session.
- **Workout history:** Review completed workouts and search by workout name, date, or notes.
- **Progress tracking:** View daily workout duration over 7 or 30 days and track consecutive workout days.
- **Account access:** Sign in with email and password, toggle password visibility, and optionally stay signed in for 30 days.
- **Password recovery:** Request a reset email through Resend and choose a new password using a link that expires after one hour.
- **Responsive interface:** Desktop navigation changes to bottom navigation on smaller screens, with layouts adapted for mobile.

## Tech stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, TypeScript, Vite, Tailwind CSS, React Router, Axios |
| Backend | Node.js, Express, Mongoose |
| Email | Resend |
| Database | MongoDB Atlas |
| Authentication | JSON Web Tokens and bcrypt password hashing |
| Deployment | DigitalOcean Droplet, Ubuntu, Nginx, PM2, Let's Encrypt |

## Implementation details

- Each workout references its owner and exercise-library entries, with the workout's sets stored alongside each exercise. The backend checks ownership before returning or modifying an individual workout.
- Completing a workout records its finish time. Progress calculations use the start and finish timestamps, group sessions by local calendar date, and count multiple sessions on the same day as one streak day.
- The API validates request bodies and IDs, limits repeated requests with `express-rate-limit`, and adds security headers to Express responses with Helmet.
- Development requests use the local backend. Production requests use the relative `/api` path, which Nginx forwards to Express while serving the frontend's static build.
- Password-reset tokens are stored as hashes and consumed when the password changes. A successful reset invalidates existing sign-in tokens, and reset endpoints are rate-limited.

## Third-party visuals  

The interface uses Lucide icons, exercise illustrations from `@bryllim/workout-guide`, muscle diagrams from `@mjcdev/react-body-highlighter`, and exercise photographs.
