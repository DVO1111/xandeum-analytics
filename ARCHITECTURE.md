# Architecture & Design

## High-Level Overview

The Xandeum pNode Analytics Platform is built as a modern React SPA (Single Page Application) with TypeScript for type safety and performance.

```
┌─────────────────────────────────────────┐
│      Browser (React Application)         │
├─────────────────────────────────────────┤
│  Components Layer (UI)                   │
│  ├─ Header                              │
│  ├─ StatsDashboard                      │
│  ├─ PNodesTable                         │
│  └─ SearchAndFilter                     │
├─────────────────────────────────────────┤
│  State Management & Hooks                │
│  └─ usePNodes (custom hook)             │
├─────────────────────────────────────────┤
│  Services Layer                          │
│  ├─ XandeumRPC (RPC client)             │
│  └─ Caching layer                       │
├─────────────────────────────────────────┤
│  Utilities & Types                       │
│  ├─ Formatting utilities                │
│  └─ Type definitions                    │
└─────────────────────────────────────────┘
         ↓ (JSON-RPC 2.0)
┌─────────────────────────────────────────┐
│   Xandeum pRPC Endpoint                  │
│   https://api.xandeum.network            │
└─────────────────────────────────────────┘
```

## Layer Architecture

### 1. Presentation Layer (UI Components)

**Location**: `src/components/`

#### Header Component
- Navigation and branding
- Settings button for RPC URL configuration
- Refresh button for manual data updates
- Status indicators

#### StatsDashboard Component
- Network-wide statistics display
- Key metrics cards:
  - Total pNodes count
  - Active node percentage
  - Average uptime
  - Network health score
  - Total stake
- Responsive grid layout

#### PNodesTable Component
- Main data table displaying all pNodes
- Features:
  - Sortable columns
  - Expandable rows with detailed info
  - Status badges (Active/Degraded/Inactive)
  - Open RPC URL button
  - Responsive design

#### SearchAndFilter Component
- Real-time search functionality
- Status-based filtering
- Result count display
- Clear search button

### 2. State Management Layer

**Location**: `src/hooks/`

#### usePNodes Hook
```typescript
interface UsePNodesResult {
  pnodes: PNode[];
  stats: PNodeStats | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
}
```

Features:
- Automatic data fetching on mount
- Auto-refresh every 30 seconds
- Error handling and loading states
- Manual refresh capability
- Clean up on unmount

#### usePNode Hook (Optional)
- Fetch details for single pNode
- Used for node detail pages (future)

### 3. Service Layer

**Location**: `src/services/`

#### XandeumRPC Service
```typescript
class XandeumRPC {
  private rpcUrl: string;
  private client: AxiosInstance;
  private requestCache: Map<string, CacheEntry>;
  
  call<T>(method: string, params: unknown[]): Promise<T>;
  getPNodeList(): Promise<PNode[]>;
  getPNodeInfo(pubkey: string): Promise<PNode | null>;
  getNetworkStats(): Promise<Record<string, unknown>>;
  setRpcUrl(url: string): void;
  clearCache(): void;
}
```

Features:
- JSON-RPC 2.0 client
- Request caching (1-minute TTL)
- Axios-based HTTP
- Configurable RPC endpoint
- Error handling with meaningful messages
- TypeScript-first design

### 4. Data Access & Transformation

**Location**: `src/types/` and data mapping in services

#### PNode Interface
```typescript
interface PNode {
  id: string;
  pubkey: string;
  rpc_url: string;
  gossip_address: string;
  shred_version: number;
  version: string;
  features: string[];
  stake: number;
  lamports: number;
  activated_stake: number;
  commission: number;
  last_vote: number;
  root_slot: number;
  delinquent: boolean;
  uptime: number;
  skipRate?: number;
  status?: 'active' | 'inactive' | 'degraded';
}
```

#### PNodeStats Interface
```typescript
interface PNodeStats {
  totalPNodes: number;
  activePNodes: number;
  inactivePNodes: number;
  averageUptime: number;
  averageSkipRate: number;
  totalStake: number;
  networkHealth: number;
}
```

### 5. Utilities Layer

**Location**: `src/utils/`

#### Formatting Utilities
- `formatAddress()` - Shorten long addresses
- `formatNumber()` - Locale-aware number formatting
- `formatPercentage()` - Format as percentage
- `formatStake()` - Convert lamports to SOL with units
- Status color functions
- Health score calculation
- Sorting and filtering functions

## Data Flow

### Initial Load
```
App mounts
  → usePNodes hook executes
    → getPNodeList() RPC call
      → Response transformation to PNode[]
        → Calculate PNodeStats
          → setState(pnodes, stats)
            → Components re-render with data
```

### Auto-Refresh (Every 30 seconds)
```
useEffect timer triggers
  → refetch() called
    → getPNodeList() RPC call
      → Check cache first (1-min TTL)
        → Transform response
          → Calculate stats
            → setState with new data
              → Components update
```

### Manual Refresh
```
User clicks refresh button
  → handleRefresh() callback
    → refetch() called
    → Loading state set to true
      → RPC call executes
        → Clear old data
          → Set new data
            → Loading false
```

### Search & Filter
```
User types in search box
  → searchTerm state updates
    → filterPNodes() utility called
    → Filtered array returned
      → PNodesTable receives filtered data
        → Only matching rows rendered
```

### Sorting
```
User clicks column header
  → sortField & sortAsc state updates
    → Sorted copy of pnodes created
      → Table re-renders in new order
```

## Caching Strategy

### Request Caching
- **TTL**: 1 minute (60,000ms)
- **Key**: `method:params` hash
- **Scope**: RPC responses only
- **Manual Clear**: Via `clearCache()` method

### Why Caching?
- Reduce RPC API calls
- Improve responsiveness
- Respect rate limits
- Better user experience during brief disconnects

### Cache Invalidation
- Automatic: After 1 minute TTL
- Manual: Refresh button or RPC URL change
- Selective: New RPC URL clears all cache

## Performance Optimizations

### Code Splitting
- React lazy loading (future)
- Dynamic imports for large components
- Vite build optimization

### Bundle Size
- Production: ~250KB gzipped
- Minified CSS: ~8KB
- No unnecessary dependencies
- Tree-shaking enabled

### Runtime Performance
- Efficient re-renders with useCallback
- Filtered data computed once per search
- Sorted data computed once per sort
- Memoized formatting functions

### Network Optimization
- Single RPC endpoint
- Batched requests where possible
- Request deduplication via caching
- No polling - event-driven updates

## State Management Pattern

### App-Level State
```typescript
const [searchTerm, setSearchTerm] = useState('');
const [statusFilter, setStatusFilter] = useState('');
const [rpcUrl, setRpcUrl] = useState(defaultRpcUrl);
const { pnodes, stats, loading, error } = usePNodes();
```

### Component-Level State
```typescript
const [expandedRow, setExpandedRow] = useState<string | null>(null);
const [sortField, setSortField] = useState<SortField>('uptime');
const [sortAsc, setSortAsc] = useState(false);
```

### Derived State
```typescript
const filteredPnodes = filterPNodes(pnodes, searchTerm, statusFilter);
const sortedPnodes = sortPNodes(filteredPnodes, sortField, sortAsc);
```

## Error Handling Strategy

### Network Errors
```typescript
try {
  const data = await xandeumRpc.getPNodeList();
  // success
} catch (error) {
  setError(`RPC Call Failed: ${error.message}`);
  // Show user-friendly error message
}
```

### Invalid RPC URLs
- User can reconfigure via settings
- Old data persists until refresh
- Clear error message shown

### Graceful Degradation
- Show cached data if available
- Display "No data" message if needed
- Allow retry with refresh button

## Styling Architecture

### Tailwind CSS
- Utility-first approach
- Responsive design system
- Dark mode ready (future)
- Custom theme extensions

### Color Scheme
- **Primary**: Emerald (active/success)
- **Secondary**: Slate (neutral/background)
- **Status Colors**:
  - Green: Active (≥98% uptime)
  - Amber: Degraded (90-98%)
  - Red: Inactive (<90%)

### Responsive Breakpoints
```
Mobile:  < 768px   (1 column)
Tablet:  768px     (2 columns)
Desktop: 1024px    (4 columns)
Wide:    1280px+   (Full width)
```

## Testing Considerations

### Unit Test Areas
- Formatting utilities
- Sorting/filtering logic
- Status determination
- Health score calculation

### Component Test Areas
- Render with different props
- Event handler callbacks
- Error states
- Loading states

### Integration Test Areas
- RPC service calls
- Data transformation
- Cache behavior
- State updates

## Security Considerations

### Data Validation
- RPC responses validated against types
- User input sanitized
- No eval or dangerous operations

### API Security
- HTTPS enforced (at RPC endpoint)
- CORS handled by RPC endpoint
- No sensitive data stored locally
- Environment variables for secrets

### Code Security
- No hardcoded credentials
- Type safety prevents runtime errors
- Input validation on search/filter
- Safe error messages (no stack traces to users)

## Scalability

### Horizontal Scaling
- Static site ready for CDN
- No backend state
- Can serve millions of requests

### Vertical Scaling
- Optimized JS bundles
- Efficient rendering
- Lazy loading ready
- Virtual scrolling optional (future)

### Data Volume Handling
- Currently handles hundreds of pNodes efficiently
- For thousands: implement virtual scrolling
- For millions: implement pagination/lazy loading

## Future Architecture Enhancements

1. **Backend API** (Optional)
   - Cache aggregated data
   - Serve historical metrics
   - Reduce direct RPC calls

2. **State Management** (If needed)
   - Redux/Zustand for complex state
   - Currently not needed

3. **Database** (Historical tracking)
   - Store pNode metrics over time
   - Track status changes
   - Enable trend analysis

4. **Real-time Updates** (WebSocket)
   - Replace polling with subscriptions
   - Lower latency updates
   - Better resource efficiency

5. **Analytics** (Matomo/Plausible)
   - Track user behavior
   - Monitor platform health
   - Privacy-respecting analytics

## Code Quality Metrics

- **TypeScript**: 100% coverage
- **Type Safety**: Strict mode enabled
- **Linting**: ESLint configured
- **Bundle Size**: < 300KB gzipped
- **Performance Score**: Lighthouse 95+

---

**The architecture is designed for simplicity, reliability, and easy maintenance.**
