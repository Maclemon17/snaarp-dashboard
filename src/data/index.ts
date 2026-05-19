import type {
  OnlineUser, AppActivity, CountryActivity,
  WebActivityItem, FileShareMonth, EmailMonth
} from '../types';

export const cloudNetworkStats = [
  { label: 'Users', value: '3,836', change: 15, trend: 'down' as const, sparkline: [80,60,70,50,65,45,55] },
  { label: 'Groups', value: '316', change: 23, trend: 'up' as const, sparkline: [40,50,45,60,55,70,65] },
  { label: 'Uploads', value: '316', change: 23, trend: 'up' as const, sparkline: [30,45,40,55,50,65,60] },
  { label: 'Departments', value: '316', change: 23, trend: 'down' as const, sparkline: [70,60,65,50,55,45,40] },
];

export const storageData = [
  { name: 'Files', value: 30, color: '#4f6ef7' },
  { name: 'Folders', value: 20, color: '#a78bfa' },
  { name: 'Videos', color: '#34d399', value: 15 },
  { name: 'Apps', value: 10, color: '#f59e0b' },
  { name: 'Audios', value: 5, color: '#fb923c' },
  { name: 'Miscellaneous', value: 0, color: '#d1d5db' },
  { name: 'Available Space', value: 20, color: '#e5e7eb' },
];

export const fileShareData: FileShareMonth[] = [
  { month: 'JAN', public: 40, anyoneWithLink: 25, withinOrg: 60 },
  { month: 'FEB', public: 50, anyoneWithLink: 30, withinOrg: 70 },
  { month: 'MAR', public: 45, anyoneWithLink: 35, withinOrg: 65 },
  { month: 'APR', public: 55, anyoneWithLink: 28, withinOrg: 75 },
  { month: 'MAY', public: 70, anyoneWithLink: 60, withinOrg: 90 },
  { month: 'JUN', public: 65, anyoneWithLink: 55, withinOrg: 85 },
  { month: 'JUL', public: 60, anyoneWithLink: 45, withinOrg: 80 },
  { month: 'AUG', public: 75, anyoneWithLink: 50, withinOrg: 95 },
  { month: 'SEP', public: 55, anyoneWithLink: 40, withinOrg: 70 },
  { month: 'OCT', public: 65, anyoneWithLink: 48, withinOrg: 82 },
  { month: 'NOV', public: 72, anyoneWithLink: 55, withinOrg: 88 },
  { month: 'DEC', public: 68, anyoneWithLink: 52, withinOrg: 78 },
];

export const countryActivity: CountryActivity[] = [
  { country: 'United Kingdom', flag: '🇬🇧', percentage: 78, color: '#4f6ef7' },
  { country: 'Nigeria', flag: '🇳🇬', percentage: 61, color: '#22c55e' },
  { country: 'UAE', flag: '🇦🇪', percentage: 40, color: '#ef4444' },
  { country: 'Canada', flag: '🇨🇦', percentage: 59, color: '#f59e0b' },
  { country: 'United States of America', flag: '🇺🇸', percentage: 78, color: '#4f6ef7' },
];

export const deviceStats = {
  numberOfDevices: { value: '3,836', change: 16, trend: 'up' as const, sparkline: [40,55,50,65,60,75,70] },
  users: { value: '3,836', change: 15, trend: 'down' as const, sparkline: [80,60,70,50,65,45,55] },
  emails: { value: '316', change: 23, trend: 'down' as const, sparkline: [70,60,65,50,55,45,40] },
  numberOfApps: { value: '316', change: 23, trend: 'down' as const, sparkline: [65,55,60,45,50,40,35] },
  numberOfDownloads: { value: '316', change: 23, trend: 'up' as const, sparkline: [30,45,40,55,50,65,60] },
  plugged: 1923,
  unplugged: 1913,
  active: 592,
  offline: 3836,
  sent: 592,
  received: 3836,
  windows: 1403,
  mac: 632,
  linux: 1801,
  orgUsers: 1403,
  deptUsers: 632,
  groupUsers: 1801,
  readEmails: 1403,
  unreadEmails: 632,
};

export const productivityStats = {
  hours: { label: 'Hours Productivity', value: '576 Hrs', change: 15, trend: 'down' as const, sparkline: [80,60,70,50,65,45,55] },
  days: { label: 'Days Activity', value: '267 Days', change: 15, trend: 'up' as const, sparkline: [40,50,45,60,55,70,65] },
  users: { label: 'Users', value: '3,836', change: 15, trend: 'down' as const, sparkline: [70,60,65,50,55,45,40] },
  webActivity: { label: 'Web Activity', value: '178 Activities', change: 15, trend: 'up' as const, sparkline: [30,45,40,55,50,65,60] },
};

export const emailChartData = [
  { name: 'Sent', value: 583, color: '#f59e0b' },
  { name: 'Received', value: 932, color: '#4f6ef7' },
  { name: 'Unsent', value: 12, color: '#e5e7eb' },
];

export const emailMonthData: EmailMonth[] = [
  { month: 'JAN', sent: 1000, received: 1500, unsent: 200 },
  { month: 'FEB', sent: 1200, received: 1800, unsent: 300 },
  { month: 'MAR', sent: 900, received: 1400, unsent: 150 },
  { month: 'APR', sent: 1100, received: 1600, unsent: 250 },
  { month: 'MAY', sent: 1300, received: 2000, unsent: 180 },
  { month: 'JUN', sent: 1400, received: 2200, unsent: 220 },
  { month: 'JUL', sent: 1600, received: 2400, unsent: 190 },
  { month: 'AUG', sent: 1500, received: 2100, unsent: 210 },
  { month: 'SEP', sent: 1200, received: 1900, unsent: 170 },
  { month: 'OCT', sent: 1350, received: 2050, unsent: 200 },
  { month: 'NOV', sent: 1450, received: 2150, unsent: 230 },
  { month: 'DEC', sent: 1550, received: 2300, unsent: 195 },
];

export const onlineUsers: OnlineUser[] = [
  { id: '1', name: 'Annette Black', avatar: 'AB', location: 'Ottawa, Canada', organization: 'MSBM, Ottawa', device: 'Windows', activity: 'Google Chrome', activityIcon: '🌐', timeUsage: '3 hours 12 minutes', online: true },
  { id: '2', name: 'Floyd Miles', avatar: 'FM', location: 'Lagos, Nigeria', organization: 'MSBM, Lagos', device: 'Windows', activity: 'Instagram', activityIcon: '📷', timeUsage: '2 hours 8 minutes', online: true },
  { id: '3', name: 'Ronald Richards', avatar: 'RR', location: 'Dubai, UAE', organization: 'MSBM, Dubai', device: 'Mac', activity: 'Microsoft Teams', activityIcon: '💬', timeUsage: '6 hours 45 minutes', online: false },
  { id: '4', name: 'Guy Hawkins', avatar: 'GH', location: 'London, UK', organization: 'MSBM, London', device: 'Windows', activity: 'Instagram', activityIcon: '📷', timeUsage: '1 hour 30 minutes', online: true },
  { id: '5', name: 'Jane Cooper', avatar: 'JC', location: 'Frankfurt, Germany', organization: 'MSBM, Frankfurt', device: 'Mac', activity: 'Google Chrome', activityIcon: '🌐', timeUsage: '9 hours 10 minutes', online: true },
  { id: '6', name: 'Leslie Alexander', avatar: 'LA', location: 'Rome, Italy', organization: 'MSBM, Rome', device: 'Windows', activity: 'YouTube', activityIcon: '▶️', timeUsage: '45 minutes', online: false },
  { id: '7', name: 'Annette Black', avatar: 'AB', location: 'Calgary, Canada', organization: 'MSBM, Calgary', device: 'Linux', activity: 'Opera Mini', activityIcon: '🔴', timeUsage: '45 minutes', online: false },
  { id: '8', name: 'Floyd Miles', avatar: 'FM', location: 'Mumbai, India', organization: 'MSBM, Mumbai', device: 'Mac', activity: 'WhatsApp', activityIcon: '💬', timeUsage: '45 minutes', online: true },
  { id: '9', name: 'Cody Fisher', avatar: 'CF', location: 'Lagos, Nigeria', organization: 'MSBM, Lagos', device: 'Windows', activity: 'Microsoft Teams', activityIcon: '💬', timeUsage: '45 minutes', online: false },
  { id: '10', name: 'Dianne Russell', avatar: 'DR', location: 'London, UK', organization: 'MSBM, London', device: 'Linux', activity: 'YouTube', activityIcon: '▶️', timeUsage: '45 minutes', online: true },
];

export const appActivities: AppActivity[] = [
  { id: '1', app: 'Google Chrome', icon: '🌐', color: '#4285F4', totalUsers: 34, totalHours: '3 hours 12 minutes', date: '2024-06-26 15:33:49' },
  { id: '2', app: 'YouTube', icon: '▶️', color: '#FF0000', totalUsers: 12, totalHours: '2 hours 8 minutes', date: '2024-05-26 12:45:41' },
  { id: '3', app: 'Microsoft Teams', icon: '💬', color: '#6264A7', totalUsers: 16, totalHours: '6 hours 45 minutes', date: '2024-05-21 16:28:21' },
  { id: '4', app: 'WhatsApp', icon: '💬', color: '#25D366', totalUsers: 49, totalHours: '1 hour 30 minutes', date: '2024-06-26 15:33:49' },
  { id: '5', app: 'Opera Mini', icon: '🔴', color: '#FF1B2D', totalUsers: 3, totalHours: '9 hours 10 minutes', date: '2024-05-21 16:28:21' },
  { id: '6', app: 'Instagram', icon: '📷', color: '#E1306C', totalUsers: 22, totalHours: '45 minutes', date: '2024-06-26 12:45:41' },
];

export const webActivities: WebActivityItem[] = [
  { site: 'Chrome', icon: '🌐', color: '#4285F4', percentage: 78, timeSpent: '5 hours 12 minutes' },
  { site: 'Gmail', icon: '✉️', color: '#EA4335', percentage: 61, timeSpent: '2 hours 24 minutes' },
  { site: 'Firefox', icon: '🦊', color: '#FF6600', percentage: 45, timeSpent: '40 minutes' },
  { site: 'Instagram', icon: '📷', color: '#E1306C', percentage: 78, timeSpent: '5 hours 8 minutes' },
  { site: 'x.com', icon: '✕', color: '#000000', percentage: 59, timeSpent: '1 hours 8 minutes' },
  { site: 'Facebook', icon: '👤', color: '#1877F2', percentage: 61, timeSpent: '3 hours 1 minute' },
];

export const defaultWidgetOrder = [
  'cloud-network',
  'file-sharing',
  'device-management',
  'productivity-report',
  'online-users',
  'app-activity',
];
