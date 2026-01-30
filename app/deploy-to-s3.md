# Deploy React App to S3 + CloudFront

## Prerequisites
- AWS CLI configured with appropriate permissions
- S3 bucket created for static website hosting
- CloudFront distribution already created (as mentioned)

## Step 1: Build the Application

```bash
cd app
npm run build
```

This creates a `dist` folder with all static files.

## Step 2: Configure S3 Bucket for Static Website Hosting

### Via AWS CLI:
```bash
# Replace 'your-bucket-name' with your actual bucket name
aws s3 website s3://your-bucket-name --index-document index.html --error-document index.html
```

### Bucket Policy (for public access):
```json
{
    "Version": "2012-10-17",
    "Statement": [
        {
            "Sid": "PublicReadGetObject",
            "Effect": "Allow",
            "Principal": "*",
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::your-bucket-name/*"
        }
    ]
}
```

## Step 3: Deploy to S3

```bash
# Sync the dist folder to your S3 bucket
aws s3 sync dist/ s3://your-bucket-name --delete

# Set proper content types for better performance
aws s3 sync dist/ s3://your-bucket-name --delete \
  --cache-control "public, max-age=31536000" \
  --exclude "*.html" \
  --exclude "service-worker.js"

# HTML files with shorter cache (for updates)
aws s3 sync dist/ s3://your-bucket-name \
  --cache-control "public, max-age=0, must-revalidate" \
  --include "*.html" \
  --include "service-worker.js"
```

## Step 4: Update CloudFront Distribution

Since you already have CloudFront set up:

1. **Update Origin**: Point to your S3 bucket website endpoint
2. **Default Root Object**: Set to `index.html`
3. **Error Pages**: Configure 404 errors to return `index.html` (for React Router)
4. **Invalidate Cache**: After deployment, create invalidation for `/*`

### CloudFront Error Page Configuration:
- HTTP Error Code: 404
- Response Page Path: `/index.html`
- HTTP Response Code: 200

## Step 5: Automated Deployment Script

Create this script for easy deployments: