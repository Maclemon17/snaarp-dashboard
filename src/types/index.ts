export type TrendDirection = 'up' | 'down';

export interface StatCardData {
  label: string;
  value: string | number;
  change: number;
  trend: TrendDirection;
  sparkline?: number[];
}

export interface WidgetConfig {
  id: string;
  title: string;
  component: string;
}

export interface OnlineUser {
  id: string;
  name: string;
  avatar: string;
  location: string;
  organization: string;
  device: 'Windows' | 'Mac' | 'Linux';
  activity: string;
  activityIcon: string;
  timeUsage: string;
  online: boolean;
}

export interface AppActivity {
  id: string;
  app: string;
  icon: string;
  color: string;
  totalUsers: number;
  totalHours: string;
  date: string;
}

export interface CountryActivity {
  country: string;
  flag: string;
  percentage: number;
  color: string;
}

export interface WebActivityItem {
  site: string;
  icon: string;
  color: string;
  percentage: number;
  timeSpent: string;
}

export interface FileShareMonth {
  month: string;
  public: number;
  anyoneWithLink: number;
  withinOrg: number;
}

export interface EmailMonth {
  month: string;
  sent: number;
  received: number;
  unsent: number;
}
