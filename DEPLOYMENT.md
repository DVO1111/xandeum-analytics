# Deployment Guide - Xandeum pNode Analytics Platform

This guide covers multiple deployment options for the Xandeum pNode Analytics Platform.

## Option 1: Vercel (Recommended)

Vercel provides free hosting with continuous deployment from GitHub.

### Prerequisites
- GitHub account with the project repository
- Vercel account (free tier available)

### Steps

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/xandeum-analytics.git
   git branch -M main
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select your GitHub repository
   - Vercel will auto-detect Vite configuration
   - Click "Deploy"

3. **Custom Domain (Optional)**
   - In Vercel dashboard, go to Settings > Domains
   - Add your custom domain

### Environment Variables
No environment variables required for basic setup. The RPC URL can be configured through the UI.

## Option 2: GitHub Pages

Free hosting directly from GitHub, perfect for static sites.

### Steps

1. **Update vite.config.ts** (if using GitHub Pages with custom domain, skip this)
   ```typescript
   export default defineConfig({
     base: '/xandeum-analytics/', // Replace with your repo name
     plugins: [react()],
   })
   ```

2. **Add deploy script to package.json**
   ```json
   "deploy": "npm run build && gh-pages -d dist"
   ```

3. **Install gh-pages**
   ```bash
   npm install --save-dev gh-pages
   ```

4. **Deploy**
   ```bash
   npm run deploy
   ```

5. **Enable GitHub Pages**
   - Go to Settings > Pages
   - Select "Deploy from a branch"
   - Select `gh-pages` branch and `/ (root)` folder
   - Save

### Access
Your site will be available at: `https://YOUR_USERNAME.github.io/xandeum-analytics/`

## Option 3: Docker

Deploy using Docker to any cloud provider or on-premises server.

### Create Dockerfile

Already provided in repository root. Build and run:

```bash
# Build image
docker build -t xandeum-analytics:latest .

# Run container
docker run -p 3000:3000 xandeum-analytics:latest
```

### Deploy to Docker Hub

```bash
# Tag image
docker tag xandeum-analytics:latest YOUR_USERNAME/xandeum-analytics:latest

# Push to Docker Hub
docker push YOUR_USERNAME/xandeum-analytics:latest
```

### Deploy to Cloud

#### AWS (ECS)
```bash
# Create ECR repository
aws ecr create-repository --repository-name xandeum-analytics

# Push image
aws ecr get-login-password --region us-east-1 | \
  docker login --username AWS --password-stdin <YOUR_ECR_URI>

docker tag xandeum-analytics:latest <YOUR_ECR_URI>/xandeum-analytics:latest
docker push <YOUR_ECR_URI>/xandeum-analytics:latest
```

#### Google Cloud Run
```bash
gcloud builds submit --tag gcr.io/YOUR_PROJECT/xandeum-analytics
gcloud run deploy xandeum-analytics \
  --image gcr.io/YOUR_PROJECT/xandeum-analytics \
  --platform managed \
  --region us-central1 \
  --allow-unauthenticated
```

#### Azure Container Instances
```bash
az acr build --registry <YOUR_REGISTRY> --image xandeum-analytics:latest .

az container create \
  --resource-group <YOUR_GROUP> \
  --name xandeum-analytics \
  --image <YOUR_REGISTRY>/xandeum-analytics:latest \
  --ports 3000 \
  --ip-address public
```

## Option 4: Netlify

### Steps

1. **Build the project**
   ```bash
   npm run build
   ```

2. **Deploy using Netlify CLI**
   ```bash
   npm install -g netlify-cli
   netlify deploy --prod
   ```

Or connect your GitHub repo:
- Go to [netlify.com](https://netlify.com)
- Click "New site from Git"
- Select your GitHub repo
- Build command: `npm run build`
- Publish directory: `dist`
- Deploy

## Option 5: Traditional Server (VPS)

### Prerequisites
- Node.js 18+ installed on server
- PM2 or systemd for process management

### Steps

1. **Clone repository**
   ```bash
   git clone https://github.com/YOUR_USERNAME/xandeum-analytics.git
   cd xandeum-analytics
   ```

2. **Install dependencies**
   ```bash
   npm install --production
   ```

3. **Build for production**
   ```bash
   npm run build
   ```

4. **Serve with PM2**
   ```bash
   npm install -g pm2
   pm2 start "npm run preview" --name xandeum-analytics
   pm2 startup
   pm2 save
   ```

5. **Setup Nginx reverse proxy**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;

       location / {
           proxy_pass http://localhost:4173;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```

6. **Setup SSL with Let's Encrypt**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d yourdomain.com
   ```

## Option 6: Self-Hosted on Raspberry Pi

Perfect for monitoring pNodes on a local network.

### Steps

1. Install Node.js on Raspberry Pi
   ```bash
   curl -sL https://deb.nodesource.com/setup_18.x | sudo bash -
   sudo apt-get install -y nodejs
   ```

2. Clone and setup
   ```bash
   git clone https://github.com/YOUR_USERNAME/xandeum-analytics.git
   cd xandeum-analytics
   npm install
   npm run build
   ```

3. Run with systemd
   Create `/etc/systemd/system/xandeum-analytics.service`:
   ```ini
   [Unit]
   Description=Xandeum pNode Analytics
   After=network.target

   [Service]
   Type=simple
   User=pi
   WorkingDirectory=/home/pi/xandeum-analytics
   ExecStart=/usr/bin/npm run preview
   Restart=always

   [Install]
   WantedBy=multi-user.target
   ```

   Enable and start:
   ```bash
   sudo systemctl enable xandeum-analytics
   sudo systemctl start xandeum-analytics
   ```

## Monitoring & Logs

### Vercel
- Dashboard at [vercel.com/dashboard](https://vercel.com/dashboard)
- Real-time logs and analytics included
- Automatic error tracking

### Docker
```bash
# View logs
docker logs -f <container_id>

# Monitor
docker stats
```

### PM2
```bash
# View logs
pm2 logs xandeum-analytics

# Monitor
pm2 monit
```

## Performance Optimization

### CDN Setup
Use a CDN to cache static assets:

- **Vercel**: Automatic with Vercel Edge
- **GitHub Pages + Cloudflare**: Free Cloudflare CDN
- **Custom**: Use Cloudflare Workers

### Caching Headers
Vite automatically adds optimal cache headers for:
- CSS: 1 year
- JS: 1 year
- HTML: No cache

### Environment-Specific RPC URLs
Configure different RPC endpoints for different environments:
- Development: `https://api-dev.xandeum.network`
- Production: `https://api.xandeum.network`
- Custom: User-configurable via UI

## Troubleshooting

### Build fails
```bash
# Clear cache
rm -rf dist/ node_modules/ package-lock.json
npm install
npm run build
```

### High memory usage on startup
- Increase Node.js heap: `NODE_OPTIONS=--max_old_space_size=2048 npm run build`

### RPC timeout issues
- Configure longer timeout in `src/services/xandeumRpc.ts`
- Increase from 30000ms to 60000ms

### CORS issues
- Your RPC endpoint must allow cross-origin requests
- Contact Xandeum support if using custom RPC

## Monitoring & Maintenance

### Health Checks
Add monitoring to your deployment:

```bash
# Cron job to check endpoint health
0 * * * * curl -f http://localhost:5173 || echo "Down"
```

### Log Rotation
For PM2:
```bash
pm2 install pm2-logrotate
```

For Docker:
```bash
docker run --log-driver json-file \
  --log-opt max-size=10m \
  --log-opt max-file=3 \
  xandeum-analytics:latest
```

## Updates & Rollback

### Vercel
- Automatic from Git pushes
- Instant rollback to previous deployments

### Docker
```bash
# Tag new version
docker build -t xandeum-analytics:v1.1.0 .

# Roll back if needed
docker run xandeum-analytics:v1.0.0
```

### Manual deployment
```bash
# Backup current
mv /var/www/xandeum-analytics /var/www/xandeum-analytics.backup

# Deploy new version
git clone ...
npm run build
# Restart service
```

## Support

For deployment issues:
- Check the project's GitHub issues
- Join [Xandeum Discord](https://discord.gg/uqRSmmM5m)
- Review Xandeum documentation at [xandeum.network](https://xandeum.network)

---

**Choose Vercel for the easiest production deployment!**
