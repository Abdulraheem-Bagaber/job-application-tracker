# Firebase Setup Guide

Follow these steps to configure Firebase for your Job Application Tracker.

---

## 📋 Prerequisites

- Node.js 18+ installed
- npm package manager
- A Google account (for Firebase)

---

## 🔥 Step-by-Step Firebase Setup

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Add project"** or **"Create a project"**
3. Enter project name: `job-app-tracker` (or any name)
4. (Optional) Enable Google Analytics
5. Click **"Create project"** and wait for setup

---

### Step 2: Register Web App

1. In your Firebase project, click the **web icon** (`</>`) to add a web app
2. Enter app nickname: `Job Tracker Web`
3. Check **"Also set up Firebase Hosting"** (optional)
4. Click **"Register app"**
5. Copy the `firebaseConfig` object shown

---

### Step 3: Enable Authentication

1. In Firebase Console, go to **Build** → **Authentication**
2. Click **"Get started"**
3. Go to **"Sign-in method"** tab
4. Click on **"Email/Password"**
5. Toggle **"Enable"** switch
6. Click **"Save"**

---

### Step 4: Create Firestore Database

1. In Firebase Console, go to **Build** → **Firestore Database**
2. Click **"Create database"**
3. Select **"Start in test mode"** (for development)
4. Choose a location (closest to your users)
5. Click **"Enable"**

**Important**: Update security rules later for production!

---

### Step 5: Set Up Security Rules

1. In Firestore Database, go to **"Rules"** tab
2. Replace with these rules:

\`\`\`
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Applications collection - users can only access their own data
    match /applications/{applicationId} {
      allow read, write: if request.auth != null && 
                         request.auth.uid == resource.data.user_id;
      allow create: if request.auth != null && 
                    request.auth.uid == request.resource.data.user_id;
    }
  }
}
\`\`\`

3. Click **"Publish"**

---

### Step 6: Get Admin SDK Credentials (for Server-Side)

1. Go to **Project Settings** (gear icon) → **Service accounts**
2. Click **"Generate new private key"**
3. Download the JSON file
4. Open the JSON file and copy these values:
   - `project_id`
   - `client_email`
   - `private_key`

---

### Step 7: Configure Environment Variables

1. Open `.env.local` in your project root
2. Fill in the values from Step 2 (firebaseConfig):

\`\`\`env
NEXT_PUBLIC_FIREBASE_API_KEY=AIzaSy...
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abc123

# Firebase Admin SDK (from Step 6)
FIREBASE_ADMIN_PROJECT_ID=your-project-id
FIREBASE_ADMIN_CLIENT_EMAIL=firebase-adminsdk-xxxxx@your-project.iam.gserviceaccount.com
FIREBASE_ADMIN_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\nYour_Private_Key_Here\n-----END PRIVATE KEY-----\n"
\`\`\`

⚠️ **Important**: 
- Keep the quotes around `FIREBASE_ADMIN_PRIVATE_KEY`
- Replace `\n` in the private key with actual newlines OR keep as `\n` (the code handles both)
- Never commit `.env.local` to Git!

---

### Step 8: Add Indexes (for Queries)

1. In Firestore Database, go to **"Indexes"** tab
2. Click **"Create index"**
3. Create this composite index:
   - **Collection ID**: `applications`
   - **Fields to index**:
     1. `user_id` (Ascending)
     2. `created_at` (Descending)
   - **Query scope**: Collection
4. Click **"Create index"** and wait for it to build

---

### Step 9: Run the App

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000)

---

## ✅ Test Your Setup

### Test Authentication
1. Go to http://localhost:3000
2. Click "Sign Up"
3. Create an account
4. Check Firebase Console → **Authentication** → **Users** to verify

### Test Firestore
1. Add a new application in your app
2. Check Firebase Console → **Firestore Database**
3. You should see an `applications` collection with your data

---

## 🚀 Production Deployment

### Update Firestore Security Rules

Before going to production, update rules to be more strict:

\`\`\`
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /applications/{applicationId} {
      allow read: if request.auth != null && 
                  request.auth.uid == resource.data.user_id;
      
      allow create: if request.auth != null && 
                    request.auth.uid == request.resource.data.user_id &&
                    request.resource.data.keys().hasAll(['user_id', 'company_name', 'position_title', 'status']);
      
      allow update: if request.auth != null && 
                    request.auth.uid == resource.data.user_id &&
                    request.resource.data.user_id == resource.data.user_id;
      
      allow delete: if request.auth != null && 
                    request.auth.uid == resource.data.user_id;
    }
  }
}
\`\`\`

### Deploy to Vercel

1. Push code to GitHub
2. Import to Vercel
3. Add all environment variables from `.env.local`
4. Deploy
5. In Firebase Console → **Authentication** → **Settings** → **Authorized domains**
   - Add your Vercel domain (e.g., `your-app.vercel.app`)

---

## 🐛 Troubleshooting

### "Firebase: Error (auth/invalid-api-key)"
- Double-check `NEXT_PUBLIC_FIREBASE_API_KEY` in `.env.local`
- Restart dev server after updating `.env.local`

### "Missing or insufficient permissions"
- Check Firestore Security Rules
- Verify user is authenticated
- Ensure `user_id` field matches authenticated user

### "Failed to create composite index"
- Wait a few minutes for index to build
- Check **Firestore** → **Indexes** for status
- Composite indexes can take 5-10 minutes

### App not loading after Firebase migration
- Clear browser cache and cookies
- Run `npm install` again
- Delete `.next` folder and restart: `rm -rf .next; npm run dev`

---

## 📚 Additional Resources

- [Firebase Documentation](https://firebase.google.com/docs)
- [Firestore Data Modeling](https://firebase.google.com/docs/firestore/data-model)
- [Firebase Security Rules](https://firebase.google.com/docs/firestore/security/get-started)
- [Firebase Authentication](https://firebase.google.com/docs/auth)

---

**Ready to use!** Your Job Application Tracker now uses Firebase for authentication and Firestore for data storage.
