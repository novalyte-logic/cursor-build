# Novalyte App - Cloud Run Deployment Guide

## Overview
This document provides complete instructions for deploying the Novalyte app to Google Cloud Run.

## Prerequisites
1. Google Cloud SDK (`gcloud`) installed and configured
2. Docker installed (for local testing)
3. Access to a GCP project with Cloud Run API enabled
4. Billing enabled on your GCP project

## Project Configuration
- **Service Name**: `novalyte-app`
- **Region**: `us-central1`
- **Port**: `8080`
- **Container Image**: `gcr.io/$PROJECT_ID/novalyte-app:$COMMIT_SHA`

## Deployment Methods

### Method 1: Using Cloud Build (Recommended)

This method uses the `cloudbuild.yaml` file for automated builds and deployments.

```bash
# Set your GCP project ID
export PROJECT_ID=your-gcp-project-id

# Submit the build
gcloud builds submit --config=cloudbuild.yaml --project=$PROJECT_ID
```

### Method 2: Manual Deployment

#### Step 1: Build and Push Docker Image

```bash
# Set your GCP project ID
export PROJECT_ID=your-gcp-project-id

# Build the Docker image
docker build -t gcr.io/$PROJECT_ID/novalyte-app:latest .

# Push to Container Registry
docker push gcr.io/$PROJECT_ID/novalyte-app:latest
```

#### Step 2: Deploy to Cloud Run

```bash
# Deploy the service
gcloud run deploy novalyte-app \
  --image gcr.io/$PROJECT_ID/novalyte-app:latest \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated \
  --port 8080 \
  --memory 512Mi \
  --cpu 1 \
  --min-instances 0 \
  --max-instances 10 \
  --timeout 300 \
  --project $PROJECT_ID
```

### Method 3: Using Cloud Run YAML Manifest

```bash
# Set your GCP project ID
export PROJECT_ID=your-gcp-project-id
export IMAGE_TAG=latest

# Replace image placeholder in cloudrun.yaml
sed "s|IMAGE_PLACEHOLDER|gcr.io/$PROJECT_ID/novalyte-app:$IMAGE_TAG|g" cloudrun.yaml > cloudrun-deploy.yaml

# Deploy using the manifest
gcloud run services replace cloudrun-deploy.yaml --region us-central1 --project $PROJECT_ID
```

## Environment Variables

If you need to set environment variables (e.g., `GEMINI_API_KEY`), add them during deployment:

```bash
gcloud run services update novalyte-app \
  --set-env-vars GEMINI_API_KEY=your-api-key \
  --region us-central1 \
  --project $PROJECT_ID
```

Or add to `cloudrun.yaml`:

```yaml
env:
  - name: GEMINI_API_KEY
    value: "your-api-key"
  - name: PORT
    value: "8080"
```

## DNS Configuration for app.novalyte.io

### Step 1: Get Cloud Run Service URL

```bash
# Get the service URL
gcloud run services describe novalyte-app \
  --region us-central1 \
  --format 'value(status.url)' \
  --project $PROJECT_ID
```

### Step 2: Configure DNS

1. **Option A: Using Cloud Run Custom Domain (Recommended)**
   ```bash
   # Map custom domain
   gcloud run domain-mappings create \
     --service novalyte-app \
     --domain app.novalyte.io \
     --region us-central1 \
     --project $PROJECT_ID
   ```
   
   Then add the DNS records provided by the command output to your DNS provider.

2. **Option B: Manual DNS Configuration**
   - Add a CNAME record in your DNS provider:
     - **Name**: `app`
     - **Type**: `CNAME`
     - **Value**: `[your-cloud-run-service-url]` (e.g., `novalyte-app-xxxxx-uc.a.run.app`)
   - Or use an A record pointing to the Cloud Run IP (less recommended)

### Step 3: SSL Certificate

Cloud Run automatically provisions SSL certificates for custom domains. The certificate will be provisioned automatically after DNS propagation (can take up to 24 hours).

## Local Testing

### Test Docker Build Locally

```bash
# Build the image
docker build -t novalyte-app:local .

# Run the container
docker run -p 8080:8080 novalyte-app:local

# Test in browser
open http://localhost:8080
```

### Test Production Build Locally

```bash
# Build the app
npm run build

# Preview the production build
npm run preview
# or
npm start
```

## Monitoring and Logs

### View Logs

```bash
gcloud run services logs read novalyte-app \
  --region us-central1 \
  --project $PROJECT_ID
```

### View Service Details

```bash
gcloud run services describe novalyte-app \
  --region us-central1 \
  --project $PROJECT_ID
```

## Troubleshooting

### Common Issues

1. **Build fails**: Check that all dependencies are in `package.json`
2. **Port not exposed**: Ensure Dockerfile exposes port 8080
3. **Service won't start**: Check logs for errors
4. **DNS not working**: Verify DNS propagation with `dig app.novalyte.io`

### Health Check

The Dockerfile includes a health check. Monitor it:

```bash
docker inspect --format='{{json .State.Health}}' <container-id>
```

## Cost Optimization

- **Min instances**: Set to 0 to avoid charges when not in use
- **Max instances**: Adjust based on traffic
- **Memory/CPU**: Current config (512Mi/1 CPU) is cost-effective for most use cases

## Security

- The service is configured with `--allow-unauthenticated` for public access
- To restrict access, remove this flag and configure IAM
- Use environment variables for secrets (not hardcoded in code)

## Updates and Rollbacks

### Update Service

```bash
# Build and push new image
gcloud builds submit --config=cloudbuild.yaml

# Or manually
docker build -t gcr.io/$PROJECT_ID/novalyte-app:v2 .
docker push gcr.io/$PROJECT_ID/novalyte-app:v2
gcloud run services update novalyte-app --image gcr.io/$PROJECT_ID/novalyte-app:v2 --region us-central1
```

### Rollback

```bash
# List revisions
gcloud run revisions list --service novalyte-app --region us-central1

# Rollback to previous revision
gcloud run services update-traffic novalyte-app \
  --to-revisions PREVIOUS_REVISION=100 \
  --region us-central1
```

