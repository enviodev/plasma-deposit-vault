# 🧭 Plasma Vault Dashboard

A comprehensive React TypeScript dashboard for analyzing Plasma vault deposit behavior with a terminal-inspired dark theme.

## 🚀 Features

### 📈 Core Time Series

1. **Cumulative Deposits Over Time** - Line chart showing total USD deposits over time
2. **Daily Deposit Volume** - Bar chart with deposit count line overlay

### 🧑‍🤝‍🧑 User Behavior

3. **Top Depositors Leaderboard** - Horizontal ranking of top users by deposit amount
4. **Repeat vs One-Time Depositors** - Pie chart showing user behavior patterns

### 🪙 Token-Specific Behavior

5. **Token Share Breakdown** - Pie chart showing stablecoin preference distribution
6. **Token Preference Shift Over Time** - Stacked area chart showing token usage evolution

### 📈 Share Minting Dynamics

7. **Shares vs Deposits** - Scatter plot analyzing share-to-deposit ratios

### 🧠 Advanced Analytics

8. **The Final Rush** - Area chart showing last 7 days of deposit activity
9. **Deposit Window Footprint** - Bar chart showing new user acquisition over time

## 🛠️ Setup

### Prerequisites

- Node.js v20
- GraphQL server running at `http://localhost:8080/v1/graphql`

### Installation

```bash
cd vis
npm install
npm start
```

The dashboard will be available at `http://localhost:3000`

## 🎨 Design

### Terminal Theme

- **Background**: Dark (#0a0a0a)
- **Surface**: Dark gray (#1a1a1a)
- **Borders**: Medium gray (#2a2a2a)
- **Text**: Light gray (#e0e0e0)
- **Accent**: Green (#00ff00)
- **Font**: JetBrains Mono

### Chart Colors

- **Success**: Green (#00ff00)
- **Info**: Blue (#0088ff)
- **Warning**: Orange (#ffaa00)
- **Error**: Red (#ff4444)

## 📊 Data Sources

The dashboard connects to a GraphQL endpoint and queries the following entities:

- `DailyDepositAggregate` - Daily deposit summaries
- `Token` - Token information and totals
- `User` - User deposit behavior
- `Enter` - Individual deposit events

## 🔧 Configuration

### GraphQL Endpoint

Update the endpoint in `src/graphql/client.ts`:

```typescript
const httpLink = createHttpLink({
  uri: "http://localhost:8080/v1/graphql",
});
```

### Chart Customization

All charts use Recharts with custom terminal styling. Colors and themes can be modified in:

- `tailwind.config.js` - Terminal color palette
- `src/index.css` - Chart styling overrides

## 📱 Responsive Design

The dashboard is fully responsive with:

- **Desktop**: 2-column grid layout
- **Tablet**: Adaptive grid sizing
- **Mobile**: Single column layout

## 🚀 Performance

- **Lazy Loading**: Charts render only when visible
- **Caching**: Apollo Client provides intelligent caching
- **Optimized**: Minimal re-renders with React.memo patterns

## 🔍 Analytics Insights

### Key Metrics Tracked

- **Total Deposits**: Cumulative USD value over time
- **User Behavior**: Repeat vs one-time depositor patterns
- **Token Preferences**: Which stablecoins were most popular
- **Timing Patterns**: When users made their deposits
- **Share Dynamics**: Relationship between deposits and shares issued

### Expected Patterns

- **FOMO Effect**: Increased deposits as deadline approaches
- **Token Shifts**: Changes in stablecoin preference over time
- **Whale Behavior**: Large depositors and their patterns
- **User Acquisition**: New user onboarding timeline

## 🛠️ Development

### Adding New Charts

1. Create component in `src/components/charts/`
2. Add to Dashboard layout in `src/components/Dashboard.tsx`
3. Update GraphQL queries if needed

### Styling

- Use Tailwind classes with terminal color palette
- Maintain monospace font consistency
- Follow terminal aesthetic guidelines

## 📝 License

MIT License - Feel free to modify and extend for your needs!
