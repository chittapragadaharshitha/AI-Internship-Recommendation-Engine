# Email Feature Setup Guide

This application includes an email feature that sends personalized internship recommendations to users' email addresses.

## Prerequisites

To use the email functionality, you need:

1. **Supabase Project** (Already Connected)
   - Project ID: lwupjszcnygcyvgxexcl
   - The backend server is deployed as a Supabase Edge Function

2. **Resend API Key** (Required)
   - Sign up at [https://resend.com](https://resend.com)
   - Get your API key from the dashboard
   - Resend provides 100 free emails per day

## Setup Instructions

### Step 1: Get Your Resend API Key

1. Go to [https://resend.com](https://resend.com) and create an account
2. Navigate to the API Keys section
3. Create a new API key
4. Copy the key (it starts with `re_`)

### Step 2: Add the API Key to Supabase

1. Go to your Supabase dashboard: https://supabase.com/dashboard/project/lwupjszcnygcyvgxexcl
2. Navigate to **Settings** → **Edge Functions** → **Secrets**
3. Click **Add New Secret**
4. Set the name as: `RESEND_API_KEY`
5. Paste your Resend API key as the value
6. Click **Save**

### Step 3: Deploy the Edge Function (If not already deployed)

The edge function is located at `/supabase/functions/server/index.tsx`. To deploy:

```bash
# Install Supabase CLI if you haven't already
npm install -g supabase

# Login to Supabase
supabase login

# Link to your project
supabase link --project-ref lwupjszcnygcyvgxexcl

# Deploy the function
supabase functions deploy server
```

## How It Works

1. **User Journey:**
   - User fills out the profile form (including email address)
   - System generates personalized internship recommendations
   - User clicks "Email Recommendations" button
   - User receives a beautifully formatted email with all recommendations

2. **Email Content Includes:**
   - User's name
   - Each recommended internship with:
     - PM Scheme ID (for easy application)
     - Company name
     - Sector and location
     - Duration and stipend
     - Skills required
     - Description and eligibility

3. **Technical Flow:**
   - Frontend sends POST request to Supabase Edge Function
   - Edge Function formats the email (HTML + plain text)
   - Resend API sends the email to the user
   - Success/error toast notification shown to user

## Email Template

The email is sent with:
- **From:** PM Internship Scheme <onboarding@resend.dev>
- **Subject:** Your {X} Personalized Internship Recommendations
- **Format:** Professional HTML email with fallback plain text

## Troubleshooting

### Error: "Email service not configured"
- The RESEND_API_KEY environment variable is not set
- Follow Step 2 above to add the secret

### Error: "Failed to send email"
- Check if your Resend API key is valid
- Verify you haven't exceeded Resend's free tier limit (100 emails/day)
- Check Supabase Edge Function logs for detailed error messages

### Email not received
- Check spam/junk folder
- Verify the email address entered is correct
- With Resend free tier, you can only send to verified email addresses (add them in Resend dashboard)

## Custom Domain Email (Optional)

To send emails from your own domain:

1. In Resend dashboard, add and verify your domain
2. Update the `from` field in `/supabase/functions/server/index.tsx`:
   ```typescript
   from: "PM Internship Scheme <noreply@yourdomain.com>",
   ```
3. Redeploy the edge function

## Security Notes

- API keys are stored securely in Supabase Secrets (server-side only)
- Never expose the RESEND_API_KEY in frontend code
- Email addresses are only used for sending recommendations (not stored)
- The application uses Supabase authentication for API access

## Support

For issues with:
- **Resend:** Visit [https://resend.com/docs](https://resend.com/docs)
- **Supabase Edge Functions:** Visit [https://supabase.com/docs/guides/functions](https://supabase.com/docs/guides/functions)
