# How to Fix "Insufficient Authentication Scopes" Error in EmailJS

## Problem
You're getting the error: `412 Gmail_API: Request had insufficient authentication scopes`

This means your Gmail service in EmailJS doesn't have the proper permissions to send emails.

## Solution: Re-authenticate Gmail Service in EmailJS

### Step 1: Go to EmailJS Dashboard
1. Visit: https://dashboard.emailjs.com/admin
2. Log in to your EmailJS account

### Step 2: Navigate to Email Services
1. Click on **"Email Services"** in the left sidebar
2. Find your Gmail service (service_2283ihd)
3. Click on it to open the service settings

### Step 3: Re-authenticate Gmail
1. Look for an **"Authenticate"** or **"Re-authenticate"** button
2. Click it to start the OAuth flow
3. You'll be redirected to Google's authorization page
4. **Important**: Make sure to grant ALL required permissions:
   - ✅ Send email on your behalf
   - ✅ Read and send email (if available)
   - ✅ Full Gmail access (if needed)

### Step 4: Grant Proper Scopes
When Google asks for permissions, make sure to:
1. Click **"Allow"** for all permission requests
2. Don't skip any permission screens
3. Complete the full authorization process

### Step 5: Verify Service Status
1. After re-authentication, check that the service shows as **"Active"** or **"Connected"**
2. The status should be green/active

### Step 6: Test Your Contact Form
1. Go back to your website
2. Try submitting the contact form again
3. The error should be resolved

## Alternative: Use a Different Email Service

If Gmail continues to have issues, you can:

### Option 1: Use Outlook/Office 365
1. In EmailJS dashboard, add a new service
2. Choose "Outlook" or "Office 365"
3. Authenticate with your Microsoft account
4. Update the Service ID in `script.js`

### Option 2: Use EmailJS's Default Service
1. EmailJS provides a default SMTP service
2. This doesn't require OAuth authentication
3. Set it up in the Email Services section

## Required Gmail API Scopes

For sending emails, your Gmail service needs:
- `https://www.googleapis.com/auth/gmail.send` - Send emails
- `https://www.googleapis.com/auth/gmail.compose` - Compose emails

## Still Having Issues?

1. **Clear Browser Cache**: Clear your browser cache and cookies
2. **Try Incognito Mode**: Test in an incognito/private window
3. **Check Gmail Account**: Make sure your Gmail account (guruhugar6777@gmail.com) is active
4. **Contact EmailJS Support**: If issues persist, contact EmailJS support

## Quick Checklist

- [ ] Logged into EmailJS dashboard
- [ ] Navigated to Email Services
- [ ] Found service_2283ihd (Gmail service)
- [ ] Clicked "Re-authenticate" or "Authenticate"
- [ ] Granted ALL permissions to Google
- [ ] Service shows as "Active" or "Connected"
- [ ] Tested contact form again

## Current Configuration

- **Public Key**: ZdHc_qHIH4AwkeiOS
- **Service ID**: service_2283ihd
- **Template ID**: template_31nd4w2
- **Email**: guruhugar6777@gmail.com

After fixing the authentication, your contact form should work perfectly!



