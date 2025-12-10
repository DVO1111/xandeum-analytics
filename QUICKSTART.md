# Quick Start Guide

Get the Xandeum pNode Analytics Platform running in minutes!

## 30-Second Setup

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Open Browser
Visit: `http://localhost:5173`

That's it! 🎉

## What You'll See

The dashboard displays:
- **Network Statistics**: Total pNodes, active count, uptime, health score
- **Interactive Table**: All pNodes with sortable columns
- **Search & Filter**: Find specific nodes by address or RPC URL
- **Real-time Updates**: Data refreshes every 30 seconds

## First-Time Tips

### Change RPC Endpoint
1. Click the ⚙️ (Settings) icon in the header
2. Enter a custom RPC URL
3. Click Save

The platform will refresh data from the new endpoint.

### Search for pNodes
1. Type in the search box to find nodes by:
   - Public key (address)
   - RPC URL
   - Any identifier

### Filter by Status
1. Select a status from the dropdown:
   - **Active**: Uptime ≥ 98%
   - **Degraded**: Uptime 90-98%
   - **Inactive**: Uptime < 90%

### Sort the Table
Click any column header to sort:
- Uptime (highest/lowest)
- Skip Rate (best/worst)
- Stake (largest/smallest)
- Commission (lowest/highest)

### View Node Details
Click the ▼ arrow on any row to see:
- Gossip address
- Shred version
- Last vote slot
- Root slot
- Features
- And more!

## Manual Refresh

Click the 🔄 icon in the header to:
- Fetch latest pNode data
- Update all statistics
- Clear any stale data

## Common Tasks

### Deploy to Production

**Easiest: Vercel (Recommended)**
```bash
npm run build
# Then push to GitHub and connect to Vercel
```

**Alternative: Build locally**
```bash
npm run build
# Files ready in dist/ folder
```

### Generate Static Files
```bash
npm run build
```

Output: `dist/` folder ready for any web server

### Preview Production Build
```bash
npm run preview
```

Serves production build locally at `http://localhost:4173`

## Project Structure

```
xandeum-analytics/
├── src/
│   ├── components/         # React components
│   ├── hooks/             # Custom hooks
│   ├── services/          # API services
│   ├── types/             # TypeScript types
│   ├── utils/             # Helper functions
│   └── App.tsx            # Main app
├── dist/                  # Production build (after npm run build)
├── package.json           # Dependencies
├── README.md              # Full documentation
├── DEPLOYMENT.md          # Deployment guide
└── Dockerfile             # For Docker deployments
```

## API Integration

The platform connects to Xandeum pRPC endpoints using JSON-RPC 2.0.

### Default RPC Endpoint
```
https://api.xandeum.network
```

### Available RPC Methods
- `getPnodeList` - Get all pNodes
- `getPnodeInfo` - Get specific pNode details
- `getNetworkStats` - Get network statistics
- `getClusterNodes` - Get cluster information

## Key Features

✅ **Real-time Monitoring** - Updates every 30 seconds  
✅ **Interactive Table** - Sort, search, and expand rows  
✅ **Network Stats** - High-level metrics dashboard  
✅ **Responsive Design** - Works on desktop, tablet, mobile  
✅ **Type-Safe** - Full TypeScript support  
✅ **Production Ready** - Optimized build and caching  

## Troubleshooting

### No Data Appears?
- Check RPC URL is correct
- Verify network connection
- Click refresh button
- Check browser console for errors

### Slow Performance?
- RPC endpoint may be overloaded
- Try alternative RPC URL
- Check your internet connection
- Browser cache: Ctrl+Shift+Delete (clear cache)

### Build Fails?
```bash
# Clear everything and reinstall
rm -rf node_modules dist
npm install
npm run build
```

## Need Help?

- 📖 See [README.md](README.md) for full documentation
- 🚀 Check [DEPLOYMENT.md](DEPLOYMENT.md) for deployment options
- 🤝 Join [Xandeum Discord](https://discord.gg/uqRSmmM5m)
- 🌐 Visit [xandeum.network](https://xandeum.network)

## Available Commands

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Check code quality
npm run format    # Format code (if configured)
```

## Next Steps

1. ✅ Start the dev server: `npm run dev`
2. 🔍 Explore the dashboard
3. 🎨 Customize the RPC endpoint
4. 📊 Review pNode data
5. 🚀 Deploy to production

## Tips for Best Experience

- **Use modern browser**: Chrome, Firefox, Safari, Edge
- **Good internet**: Stable connection for real-time updates
- **Bookmark site**: Easy access to dashboard
- **Check regularly**: Monitor pNode network health

---

**Enjoy exploring Xandeum pNodes!** 🌟
