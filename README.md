# Job Application Tracker

A modern, full-stack job application tracking web app built with Next.js, TypeScript, Tailwind CSS, and Supabase.

## 🚀 Features

### MVP Features
- ✅ **User Authentication** - Secure email/password auth with Supabase
- ✅ **Application Management** - Add, edit, delete job applications
- ✅ **Status Tracking** - Track applications through pipeline stages (Wishlist, Applied, Interview, Offer, Rejected, Accepted)
- ✅ **Dashboard** - Visual overview with stats cards and recent applications
- ✅ **Search & Filter** - Find applications by company, position, or status
- ✅ **Application Details** - Store company, position, salary range, location, job type, notes, and more

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Firebase Firestore
- **Authentication**: Firebase Auth
- **Form Validation**: Zod + React Hook Form
- **Notifications**: Sonner
- **Date Utilities**: date-fns

## 📦 Project Structure

```
job-app-tracker/
├── app/
│   ├── layout.tsx                 # Root layout with Navbar
│   ├── page.tsx                   # Landing page
│   ├── login/page.tsx             # Sign in page
│   ├── signup/page.tsx            # Sign up page
│   ├── dashboard/page.tsx         # Dashboard with stats
│   └── applications/
│       ├── page.tsx               # Applications list
│       ├── new/page.tsx           # Add new application
│       └── [id]/page.tsx          # Application detail/edit
├── components/
│   ├── Navbar.tsx                 # Navigation component
│   └── StatusBadge.tsx            # Status indicator
├── lib/
│   └── firebase/
│       ├── config.ts              # Firebase client config
│       ├── admin.ts               # Firebase Admin SDK
│       └── AuthContext.tsx        # Auth context provider
├── types/
│   └── database.types.ts          # TypeScript types
└── middleware.ts                  # Route protection
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm
- A Firebase account (free tier works)

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Firebase

1. Create a new project at [Firebase Console](https://console.firebase.google.com/)
2. Enable **Authentication** with Email/Password
3. Create a **Firestore Database** in test mode
4. Get your Firebase config from Project Settings
5. Generate Admin SDK credentials for server-side operations

**See `FIREBASE_SETUP.md` for detailed instructions.**

### 3. Configure Environment Variables

Update `.env.local` with your Firebase credentials:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_firebase_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_firebase_app_id

# Firebase Admin SDK
FIREBASE_ADMIN_PROJECT_ID=your_firebase_project_id
FIREBASE_ADMIN_CLIENT_EMAIL=your_firebase_client_email
FIREBASE_ADMIN_PRIVATE_KEY=your_firebase_private_key
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📊 Firestore Data Structure

### `applications` collection
Each document contains:
- `id` - Auto-generated document ID
- `user_id` - String (Firebase Auth UID)
- `company_name` - String (required)
- `position_title` - String (required)
- `job_url` - String (optional)
- `status` - String: wishlist | applied | interview | offer | rejected | accepted
- `salary_min` - Number (optional)
- `salary_max` - Number (optional)
- `location` - String (optional)
- `job_type` - String: full-time | part-time | contract | internship
- `notes` - String (optional)
- `applied_date` - String (ISO date, optional)
- `created_at` - Firestore Timestamp
- `updated_at` - Firestore Timestamp

Firestore Security Rules ensure users can only access their own applications.

## 🎯 Usage

1. **Sign Up** - Create an account at `/signup`
2. **Dashboard** - View your application stats and recent activity
3. **Add Applications** - Click "+ Add Application" to create entries
4. **Track Progress** - Update status as you move through the pipeline
5. **Search & Filter** - Find specific applications quickly

## 🚢 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import project to [Vercel](https://vercel.com)
3. Add environment variables in Vercel dashboard
4. Deploy!

### Update Firebase for Production

1. Update Firestore Security Rules to production mode
2. In Firebase Console, go to **Authentication** → **Settings** → **Authorized domains**
3. Add your production domain (e.g., `your-app.vercel.app`)

## 🔐 Security

- Firestore Security Rules enforce user-level access control
- Firebase Authentication for user management
- Protected routes via middleware
- Environment variables for sensitive data
- Admin SDK for secure server-side operations

## 📝 Future Enhancements

- Activity timeline tracking
- Document upload (resumes, cover letters)
- Email reminders for follow-ups
- Analytics dashboard with charts
- Export to PDF/CSV
- Chrome extension for quick-add

---

**Built with ❤️ for job seekers**
