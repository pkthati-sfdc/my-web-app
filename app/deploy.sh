#!/bin/bash

# Configuration - Update these values
S3_BUCKET="your-bucket-name"
CLOUDFRONT_DISTRIBUTION_ID="your-distribution-id"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${YELLOW}🚀 Starting deployment to S3 + CloudFront...${NC}"

# Check if AWS CLI is installed
if ! command -v aws &> /dev/null; then
    echo -e "${RED}❌ AWS CLI is not installed. Please install it first.${NC}"
    exit 1
fi

# Check if bucket name is set
if [ "$S3_BUCKET" = "your-bucket-name" ]; then
    echo -e "${RED}❌ Please update S3_BUCKET in deploy.sh with your actual bucket name${NC}"
    exit 1
fi

# Build the application
echo -e "${YELLOW}📦 Building application...${NC}"
npm run build

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ Build failed!${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Build completed successfully${NC}"

# Deploy to S3
echo -e "${YELLOW}☁️  Uploading to S3...${NC}"

# Upload all files except HTML with long cache
aws s3 sync dist/ s3://$S3_BUCKET --delete \
  --cache-control "public, max-age=31536000" \
  --exclude "*.html" \
  --exclude "service-worker.js"

# Upload HTML files with short cache for updates
aws s3 sync dist/ s3://$S3_BUCKET \
  --cache-control "public, max-age=0, must-revalidate" \
  --include "*.html" \
  --include "service-worker.js"

if [ $? -ne 0 ]; then
    echo -e "${RED}❌ S3 upload failed!${NC}"
    exit 1
fi

echo -e "${GREEN}✅ Files uploaded to S3 successfully${NC}"

# Invalidate CloudFront cache if distribution ID is provided
if [ "$CLOUDFRONT_DISTRIBUTION_ID" != "your-distribution-id" ]; then
    echo -e "${YELLOW}🔄 Invalidating CloudFront cache...${NC}"
    
    aws cloudfront create-invalidation \
      --distribution-id $CLOUDFRONT_DISTRIBUTION_ID \
      --paths "/*"
    
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ CloudFront invalidation created${NC}"
    else
        echo -e "${YELLOW}⚠️  CloudFront invalidation failed, but deployment was successful${NC}"
    fi
else
    echo -e "${YELLOW}⚠️  CloudFront distribution ID not set. Skipping cache invalidation.${NC}"
    echo -e "${YELLOW}   You may need to manually invalidate your CloudFront cache.${NC}"
fi

echo -e "${GREEN}🎉 Deployment completed successfully!${NC}"
echo -e "${GREEN}Your app should be available at your CloudFront domain.${NC}"