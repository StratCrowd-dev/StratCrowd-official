# Supabase Setup Instructions for StratCrowd Website

## Step 1: Create a Supabase Project

1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Choose a name (e.g., "stratcrowd-website")
4. Set a strong password
5. Choose a region closest to your audience (e.g., "Asia South East" for India)
6. Click "Create new project"
7. Wait for the project to be provisioned (2-3 minutes)

## Step 2: Get Your Credentials

After your project is ready:

1. Go to **Settings** → **API**
2. Copy these values:
   - **Project URL** (looks like: https://xyz.supabase.co)
   - **anon/public key** (the long string that starts with `eyJ...`)
3. Add them to your `.env.local` file:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

## Step 3: Create Database Tables

Go to **SQL Editor** in Supabase and run the following SQL queries:

### 3.1. Create Contact Form Submissions Table

```sql
-- Create contact_form_submissions table
CREATE TABLE contact_form_submissions (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  name TEXT NOT NULL,
  phone TEXT NOT NULL,
  email TEXT NOT NULL,
  business TEXT NOT NULL,
  budget TEXT NOT NULL,
  goal TEXT NOT NULL,
  tags TEXT[] DEFAULT ARRAY[]::TEXT[],
  status TEXT DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'in-progress', 'converted', 'closed')),
  notes TEXT
);

-- Create index for faster queries
CREATE INDEX idx_contact_form_submissions_status ON contact_form_submissions(status);
CREATE INDEX idx_contact_form_submissions_created_at ON contact_form_submissions(created_at DESC);
```

### 3.2. Create Tags Table

```sql
-- Create tags table
CREATE TABLE tags (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  name TEXT UNIQUE NOT NULL,
  color TEXT DEFAULT '#3b82f6' NOT NULL
);

-- Insert some default tags
INSERT INTO tags (name, color) VALUES
  ('Hot Lead', '#ef4444'),
  ('Warm Lead', '#f59e0b'),
  ('Cold Lead', '#6b7280'),
  ('E-commerce', '#10b981'),
  ('Service Business', '#3b82f6'),
  ('B2B', '#8b5cf6'),
  ('B2C', '#ec4899'),
  ('Local Business', '#06b6d4'),
  ('High Budget', '#14b8a6'),
  ('Low Budget', '#f97316'),
  ('Follow Up Required', '#dc2626'),
  ('Not Interested', '#9ca3af');
```

### 3.3. Enable Row Level Security (RLS)

```sql
-- Enable RLS on tables
ALTER TABLE contact_form_submissions ENABLE ROW LEVEL SECURITY;
ALTER TABLE tags ENABLE ROW LEVEL SECURITY;

-- Policies for contact_form_submissions
-- Allow public inserts for the contact form
CREATE POLICY "Allow public insert on contact_form_submissions"
ON contact_form_submissions
FOR INSERT
WITH CHECK (true);

-- Allow authenticated users to read (for admin page)
CREATE POLICY "Allow authenticated read on contact_form_submissions"
ON contact_form_submissions
FOR SELECT
USING (auth.role() = 'authenticated');

-- Allow authenticated users to update (for admin page)
CREATE POLICY "Allow authenticated update on contact_form_submissions"
ON contact_form_submissions
FOR UPDATE
USING (auth.role() = 'authenticated');

-- Policies for tags
CREATE POLICY "Allow public read on tags"
ON tags
FOR SELECT
USING (true);

CREATE POLICY "Allow authenticated insert on tags"
ON tags
FOR INSERT
WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated update on tags"
ON tags
FOR UPDATE
USING (auth.role() = 'authenticated');

CREATE POLICY "Allow authenticated delete on tags"
ON tags
FOR DELETE
USING (auth.role() = 'authenticated');
```

## Step 4: Set Up Authentication (Optional for Admin Page)

If you want to protect the `/admin` page with authentication:

1. Go to **Authentication** → **Providers**
2. Enable **Email** provider
3. Create an admin user:
   - Go to **Authentication** → **Users**
   - Click "Add User"
   - Enter email (e.g., admin@stratcrowd.com)
   - Enter password
   - Click "Send Invite" or "Auto Confirm User"

## Step 5: Update Your Environment Variables

Copy `.env.local.example` to `.env.local` and fill in your values:

```bash
cp .env.local.example .env.local
```

Edit `.env.local` with your actual Supabase credentials and other config values.

## Step 6: Test the Connection

Run the development server:

```bash
npm run dev
```

Visit `http://localhost:3000` and try submitting the contact form to test the Supabase integration.

## Common Issues & Solutions

### Issue: "Invalid API Key"
**Solution**: Make sure you copied the correct anon key (not the service_role_key).

### Issue: "Permission Denied"
**Solution**: Check that RLS policies are properly set up. The INSERT policy should allow public access.

### Issue: "CORS Error"
**Solution**: Ensure your `NEXT_PUBLIC_SUPABASE_URL` is correct and doesn't have a trailing slash.

### Issue: Form submissions not appearing
**Solution**: Check the Supabase dashboard → **Table Editor** → **contact_form_submissions** to see if data is being inserted.

## Additional Notes

- The `contact_form_submissions` table stores all form submissions
- The `tags` table stores predefined tags that can be applied to leads
- Use the `/admin` page to view and manage submissions
- Consider adding more tags based on your business needs
- For production, consider adding email notifications for new submissions
