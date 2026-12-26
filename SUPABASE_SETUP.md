# Draftzi - Supabase Integration Setup

This guide will help you set up Supabase backend integration with authentication for the Draftzi application.

## Prerequisites

1. Node.js and npm installed
2. A Supabase account (free tier available at [supabase.com](https://supabase.com))

## Supabase Setup

### 1. Create a New Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Choose your organization
4. Fill in your project details:
   - **Name**: Draftzi
   - **Database Password**: Create a strong password (save this!)
   - **Region**: Choose closest to your users
5. Click "Create new project"
6. Wait for the project to be ready (2-3 minutes)

### 2. Get Your Project Credentials

1. In your Supabase dashboard, go to **Settings** → **API**
2. Copy the following values:
   - **Project URL** (something like `https://xxxxx.supabase.co`)
   - **Project API Key** → **anon public** (starts with `eyJ...`)

### 3. Set Up Database Schema

1. In your Supabase dashboard, go to **SQL Editor**
2. Copy the entire content from `supabase-schema.sql` file
3. Paste it in the SQL Editor and click **Run**
4. This will create all necessary tables and security policies

### 4. Configure Authentication

1. Go to **Authentication** → **Settings** in your Supabase dashboard
2. Under **Site URL**, add your local development URL: `http://localhost:5173`
3. Under **Redirect URLs**, add:
   - `http://localhost:5173/**`
   - Your production domain when deploying
4. Configure email templates (optional):
   - Go to **Authentication** → **Email Templates**
   - Customize the "Confirm signup" and "Reset password" templates

## Application Setup

### 1. Install Dependencies

Dependencies should already be installed, but if needed:

```bash
npm install @supabase/supabase-js
```

### 2. Environment Configuration

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` file and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

### 3. Start the Development Server

```bash
npm run dev
```

The application should now be running at `http://localhost:5173`

## Features Implemented

### Authentication
- ✅ User registration with email/password
- ✅ Email verification
- ✅ User login
- ✅ Password reset
- ✅ User logout
- ✅ Protected routes
- ✅ Authentication state management

### User Profiles
- ✅ Profile creation after signup
- ✅ User type selection (Lawyer, HR Manager, Corporate)
- ✅ Industry/specialization tracking
- ✅ Profile completion workflow

### Database Schema
- ✅ User profiles table with RLS policies
- ✅ Documents table (ready for future features)
- ✅ Clients table (ready for future features)
- ✅ Automatic timestamp management

## Navigation Flow

### For New Users
1. **Landing Page** (`/`) → Sign up
2. **Signup** (`/signup`) → Choose profession & enter details
3. **Email Verification** (`/signup/verify-email`) → Check email
4. **Profile Setup** (`/profile-setup`) → Complete profile (optional)
5. **Dashboard** (`/dashboard`) → Main application

### For Existing Users
1. **Landing Page** (`/`) → Login
2. **Login** (`/login`) → Enter credentials
3. **Dashboard** (`/dashboard`) → Main application

### Protected Routes
All dashboard routes require authentication:
- `/dashboard`
- `/client-vault`
- `/documents-overview`
- `/pending-documents`
- `/compliance-calendar`
- `/notifications`
- `/profile-settings`
- `/account-settings`
- `/help`
- `/drafting`

## API Integration Points

The following components now integrate with Supabase:

### Authentication Context (`src/contexts/AuthContext.jsx`)
- Manages authentication state
- Provides auth methods (signUp, signIn, signOut, etc.)
- Handles user profile management

### Components with Auth Integration
- **Navbar**: Shows user profile dropdown when authenticated
- **Signup**: Creates new users with Supabase Auth
- **Login**: Authenticates existing users
- **ProtectedRoute**: Redirects unauthenticated users to login

## Database Tables

### user_profiles
- Stores extended user information
- Links to Supabase Auth users
- Includes profession, industry, company details

### documents (Future Use)
- Will store user documents
- Ready for document management features

### clients (Future Use)
- Will store client information
- Ready for client management features

## Security Features

- **Row Level Security (RLS)**: Users can only access their own data
- **Email Verification**: Required for new accounts
- **Secure Authentication**: Handled by Supabase Auth
- **Environment Variables**: Sensitive data stored securely

## Troubleshooting

### Common Issues

1. **"Invalid API key" error**
   - Check that your `.env` file has the correct Supabase credentials
   - Make sure you're using the `anon` key, not the `service_role` key

2. **"Table 'user_profiles' doesn't exist"**
   - Run the SQL schema from `supabase-schema.sql` in your Supabase SQL Editor

3. **Email verification not working**
   - Check your Supabase email settings
   - Verify Site URL and Redirect URLs are correctly configured

4. **Users can't access their data**
   - Ensure RLS policies are properly set up
   - Check that the user is properly authenticated

### Development Tips

- Use Supabase dashboard to monitor real-time data changes
- Check the Auth section to see registered users
- Use the Table Editor to view/edit data during development
- Monitor logs in the Logs section for debugging

## Next Steps

With authentication now set up, you can extend the application with:

1. **Document Management**: Create, edit, and store legal documents
2. **Client Management**: Add and manage client information
3. **Template System**: Pre-built document templates
4. **Collaboration Features**: Share documents with clients
5. **Billing Integration**: Subscription management
6. **Real-time Features**: Live document editing

## Support

If you encounter any issues:
1. Check the browser console for error messages
2. Review Supabase dashboard logs
3. Verify environment variables are correctly set
4. Ensure database schema is properly applied

The authentication system is now fully integrated and ready for production use!