# Xandeum pNode Analytics Platform

A web-based analytics dashboard for monitoring Xandeum storage provider nodes (pNodes) in real-time. This platform retrieves and displays comprehensive information about all active pNodes in the Xandeum network using the pRPC API.

## Features

- **Real-time pNode Monitoring**: Automatically fetches and displays current pNode data
- **Network Statistics**: View aggregate metrics including:
  - Total pNodes count
  - Active vs Inactive nodes
  - Average uptime
  - Average skip rate
  - Network health score
  - Total stake
- **Interactive pNodes Table**: 
  - Sortable columns (by uptime, skip rate, stake, commission, etc.)
  - Expandable row details with advanced information
  - Status indicators (Active, Degraded, Inactive)
- **Search & Filter**:
  - Search by address, RPC URL, or pubkey
  - Filter by status (Active, Degraded, Inactive)
  - Real-time result count
- **Configurable RPC Endpoint**: Switch between different pRPC endpoints via settings
- **Auto-refresh**: Data updates automatically every 30 seconds
- **Performance Metrics**: Track key performance indicators like:
  - Uptime percentage
  - Skip rate
  - Commission
  - Stake amount
  - Version information

## Tech Stack

- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: Lucide React Icons
- **Data Visualization**: Recharts
- **HTTP Client**: Axios
- **Date Utilities**: date-fns

## Installation

### Prerequisites
- Node.js 18+ and npm

### Setup

1. Clone or download the repository:
\\\ash
cd xandeum-analytics
\\\

2. Install dependencies:
\\\ash
npm install
\\\

3. Start the development server:
\\\ash
npm run dev
\\\

The application will be available at \http://localhost:5173\

## Usage

1. **View Dashboard**: The main page displays real-time statistics and a complete list of all pNodes
2. **Search pNodes**: Use the search box to find specific nodes by address or RPC URL
3. **Filter by Status**: Select a status filter to view only Active, Degraded, or Inactive nodes
4. **Sort Data**: Click column headers to sort by different metrics
5. **View Details**: Click the expand button to see detailed information about a specific pNode
6. **Refresh Data**: Click the refresh button to manually update pNode data
7. **Change RPC Endpoint**: Click the settings icon to configure a different pRPC URL

## Project Structure

\\\
src/
 components/          # React components
    Header.tsx      # Top navigation and settings
    StatsDashboard.tsx   # Network statistics cards
    PNodesTable.tsx  # Main pNodes listing table
    SearchAndFilter.tsx  # Search and filter controls
    index.ts        # Component exports
 hooks/              # Custom React hooks
    usePNodes.ts   # pNode data fetching hook
 services/           # API services
    xandeumRpc.ts  # RPC client with caching
 types/              # TypeScript type definitions
    index.ts       # PNode and related types
 utils/              # Utility functions
    formatting.ts  # Formatting and helper functions
 App.tsx            # Main application component
 main.tsx           # React entry point
 index.css          # Global styles
\\\

## API Integration

The platform communicates with Xandeum pRPC endpoints using JSON-RPC 2.0 protocol. Key RPC methods used:

- \getPnodeList\: Retrieves all pNodes from the network
- \getPnodeInfo\: Gets detailed information about a specific pNode
- \getNetworkStats\: Fetches network-wide statistics
- \getClusterNodes\: Gets cluster information

### Default RPC URL
\\\
https://api.xandeum.network
\\\

## Building for Production

\\\ash
npm run build
\\\

The built application will be available in the \dist\ directory, ready for deployment to any static hosting service.

## Performance Optimizations

- **RPC Request Caching**: Responses are cached for 1 minute to reduce API calls
- **Lazy Loading**: Components load efficiently with React's code splitting
- **Auto-refresh**: Data updates every 30 seconds with background polling

## Data Types

### PNode
Core structure representing a storage provider node:
- \pubkey\: Node's public key
- \pc_url\: RPC endpoint URL
- \gossip_address\: Gossip protocol address
- \uptime\: Node uptime percentage
- \skipRate\: Rate of skipped slots
- \stake\: Total stake amount
- \commission\: Commission percentage
- \status\: Current status (active/degraded/inactive)
- Additional fields for detailed metrics

### PNodeStats
Aggregated network statistics:
- \	otalPNodes\: Total number of pNodes
- \ctivePNodes\: Count of active nodes
- \verageUptime\: Network average uptime
- \verageSkipRate\: Network average skip rate
- \	otalStake\: Total network stake
- \
etworkHealth\: Overall health score

## Error Handling

- Connection errors are displayed with helpful messages
- Invalid RPC URLs can be corrected via settings
- Graceful fallbacks when data is unavailable
- Clear error messages guide users to solutions

## Deployment

### Vercel (Recommended)
\\\ash
npm install -g vercel
vercel
\\\

### GitHub Pages
\\\ash
npm run build
# Upload dist/ folder to GitHub Pages
\\\

### Docker
\\\dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=build /app/dist ./dist
EXPOSE 3000
CMD [\"serve\", \"-s\", \"dist\", \"-l\", \"3000\"]
\\\

## Monitoring & Health Checks

The application automatically:
- Refreshes pNode data every 30 seconds
- Detects and reports node status changes
- Calculates health scores based on uptime and skip rate
- Highlights degraded or offline nodes

## Future Enhancements

- Historical data tracking and trend analysis
- Performance charting over time
- Advanced filtering by stake range, version, or features
- Node reputation scoring
- Notifications for status changes
- Export data to CSV/JSON
- Dark mode toggle

## Support & Links

- **Website**: https://xandeum.network
- **Discord**: https://discord.gg/uqRSmmM5m
- **pRPC Documentation**: https://xandeum.network/docs

## License

This project is provided as-is for the Xandeum analytics platform bounty.

## Contributing

Contributions are welcome! Please feel free to submit issues and enhancement requests.

---

**Built for Xandeum - A Scalable Storage Layer for Solana dApps**
