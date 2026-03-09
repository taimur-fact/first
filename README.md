# Family Pet Clinic

Family Pet Clinic is a full-stack veterinary management platform with:
- **Mobile App (React Native + Expo)** for pet owners and vets.
- **Admin Web Panel (React + Vite)** for clinic administration.
- **Backend API (Node.js + Express + MongoDB)** with JWT authentication, cloud upload support, notifications, and role-based access.

## Monorepo Structure

```txt
.
├── backend/        # Express API + MongoDB models + business logic
├── admin-web/      # React admin dashboard
└── mobile-app/     # React Native app (Android/iOS via Expo)
```

## Features Implemented

### Core
- Role-based users: **Admin, Vet Doctor, Pet Owner**
- Authentication: register/login/refresh profile with JWT
- Pet management: add, list, update pets and vaccination history
- Appointment system: calendar date + timeslot booking, status updates, auto-approval option
- Medical records: treatments, prescriptions, lab reports, diseases, vaccinations
- Report upload metadata API (ready for Firebase/S3 signed upload flow)
- Doctor dashboard APIs for daily schedule and treatment notes
- Admin dashboard APIs for users, doctors, appointments, services, analytics, clinic settings, and notifications
- Push notification service abstraction (Firebase Admin ready)

### Extra
- Emergency contact endpoint and UI action
- Lost pet alert API + listing
- AI symptom checker endpoint (pluggable provider)
- Multi-language support wiring on mobile (i18n-ready object)
- Online store API (products)
- Stripe payment intent endpoint

---

## Installation

### 1) Clone and setup
```bash
git clone <your-repo-url>
cd family-pet-clinic
```

### 2) Backend
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

### 3) Admin Web
```bash
cd ../admin-web
npm install
npm run dev
```

### 4) Mobile App
```bash
cd ../mobile-app
npm install
npm run start
```

---

## Environment Variables

### Backend (`backend/.env`)
```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/family_pet_clinic
JWT_SECRET=change-me
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
MOBILE_APP_SCHEME=exp://127.0.0.1:19000
AUTO_APPROVE_APPOINTMENTS=true
S3_BUCKET=
S3_REGION=
S3_ACCESS_KEY=
S3_SECRET_KEY=
FIREBASE_PROJECT_ID=
FIREBASE_CLIENT_EMAIL=
FIREBASE_PRIVATE_KEY=
STRIPE_SECRET_KEY=
SMTP_HOST=
SMTP_PORT=587
SMTP_USER=
SMTP_PASS=
```

### Admin Web (`admin-web/.env`)
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### Mobile App (`mobile-app/.env`)
```env
EXPO_PUBLIC_API_BASE_URL=http://localhost:5000/api
```

---

## Deployment Guide

### Backend (Render / Railway / AWS ECS)
1. Provision MongoDB Atlas.
2. Set backend environment variables.
3. Build command: `npm install`
4. Start command: `npm start`
5. Configure CORS with production domains.
6. Add HTTPS + secret management.

### Admin Web (Vercel / Netlify)
1. Set `VITE_API_BASE_URL` to backend HTTPS URL.
2. Build command: `npm run build`
3. Publish `dist/`.

### Mobile (Expo EAS)
1. Install EAS CLI.
2. Configure app identifiers in `app.json`.
3. Run `eas build` for Android/iOS.
4. Set `EXPO_PUBLIC_API_BASE_URL` to production API.
5. Configure Firebase credentials for push notifications.

---

## Production Hardening Checklist
- Add request-rate limiting + WAF.
- Enable audit logs for medical record edits.
- Encrypt sensitive medical data at rest.
- Add unit/integration tests for critical flows.
- Configure S3/Firebase signed URL upload pipeline.
- Add role policy rules per endpoint + object-level access checks.
- Run security scans and dependency auditing.

