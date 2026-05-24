import { Marketplace } from './product';

// ─────────────────────────────────────
// ANALYTICS TYPES
// ─────────────────────────────────────

export interface ClickEvent {
  id: string;
  affiliateLinkId: string;
  userId?: string;
  timestamp: string;
  marketplace: Marketplace;
  ipAddress?: string;
  referer?: string;
}

export interface DashboardStats {
  totalClicks: number;
  totalLinks: number;
  estimatedRevenue: number;
  clicksThisMonth: number;
  revenueThisMonth: number;
  topMarketplace?: Marketplace;
}

export interface ClickChartData {
  date: string;
  clicks: number;
  revenue: number;
}

export interface MarketplaceStats {
  marketplace: Marketplace;
  clicks: number;
  links: number;
  estimatedRevenue: number;
}

export interface AnalyticsSummary {
  stats: DashboardStats;
  chartData: ClickChartData[];
  marketplaceBreakdown: MarketplaceStats[];
  recentClicks: ClickEvent[];
}
