import { User, Project, ProductInstance, Conversation, DashboardConfig } from './types';

export const mockUsers: User[] = [
  { id: 'u1', name: 'Aashif (Admin)', email: 'aashif@demo.com', role: 'admin', projectIds: ['p1', 'p2'] },
  { id: 'u2', name: 'John (Member)', email: 'john@demo.com', role: 'member', projectIds: ['p1'] },
];

export const mockProjects: Project[] = [
  { id: 'p1', name: 'Acme Corp', slug: 'acme-corp', description: 'E-commerce AI assistant for Acme Corp', integrations: { shopify: true, crm: true } },
  { id: 'p2', name: 'TechStart', slug: 'techstart', description: 'Support bot for TechStart', integrations: { shopify: false, crm: true } },
];

export const mockProductInstances: ProductInstance[] = [
  { id: 'pi1', projectId: 'p1', nameSpace: 'acme-sales', productType: 'ai-sales-assistant', createdAt: '2024-01-15' },
  { id: 'pi2', projectId: 'p1', nameSpace: 'acme-support', productType: 'ai-support-bot', createdAt: '2024-02-01' },
  { id: 'pi3', projectId: 'p2', nameSpace: 'tech-support', productType: 'ai-support-bot', createdAt: '2024-03-10' },
];

export const mockConversations: Conversation[] = [
  {
    id: 'c1', projectId: 'p1', productInstanceId: 'pi1', title: 'Product inquiry',
    createdAt: '2024-03-20',
    messages: [
      { id: 'm1', conversationId: 'c1', role: 'user', content: 'What products do you have?', timestamp: '2024-03-20T10:00:00Z' },
      { id: 'm2', conversationId: 'c1', role: 'step', content: '🔍 Searching product catalog via Shopify...', timestamp: '2024-03-20T10:00:01Z' },
      { id: 'm3', conversationId: 'c1', role: 'assistant', content: 'We have a great selection! Here are our top products:\n\n1. **Premium Widget** - $29.99\n2. **Pro Gadget** - $49.99\n3. **Ultra Device** - $99.99\n\nWould you like details on any of these?', timestamp: '2024-03-20T10:00:02Z' },
    ],
  },
  {
    id: 'c2', projectId: 'p1', productInstanceId: 'pi1', title: 'Order status',
    createdAt: '2024-03-21',
    messages: [
      { id: 'm4', conversationId: 'c2', role: 'user', content: 'Where is my order #1234?', timestamp: '2024-03-21T14:00:00Z' },
      { id: 'm5', conversationId: 'c2', role: 'step', content: '📦 Looking up order #1234 in CRM...', timestamp: '2024-03-21T14:00:01Z' },
      { id: 'm6', conversationId: 'c2', role: 'assistant', content: 'Your order #1234 is currently **in transit** and expected to arrive by March 25th. Tracking: TRACK123456', timestamp: '2024-03-21T14:00:02Z' },
    ],
  },
];

export const mockDashboardConfig: DashboardConfig = {
  projectId: 'p1',
  title: 'Admin Dashboard',
  sections: [
    {
      id: 's1', title: 'Key Metrics', order: 1, visible: true, columns: 4,
      widgets: [
        { id: 'w1', type: 'stat-card', title: 'Total Conversations', order: 1, visible: true, config: { value: '1,284', change: '+12%', trend: 'up', icon: 'message' } },
        { id: 'w2', type: 'stat-card', title: 'Active Users', order: 2, visible: true, config: { value: '342', change: '+5%', trend: 'up', icon: 'users' } },
        { id: 'w3', type: 'stat-card', title: 'Avg Response Time', order: 3, visible: true, config: { value: '1.2s', change: '-8%', trend: 'down', icon: 'clock' } },
        { id: 'w4', type: 'stat-card', title: 'Satisfaction', order: 4, visible: true, config: { value: '94%', change: '+2%', trend: 'up', icon: 'star' } },
      ],
    },
    {
      id: 's2', title: 'Analytics', order: 2, visible: true, columns: 2,
      widgets: [
        { id: 'w5', type: 'chart', title: 'Conversations Over Time', order: 1, visible: true, config: { data: [
          { name: 'Mon', value: 120 }, { name: 'Tue', value: 180 }, { name: 'Wed', value: 150 },
          { name: 'Thu', value: 210 }, { name: 'Fri', value: 190 }, { name: 'Sat', value: 80 }, { name: 'Sun', value: 60 },
        ] } },
        { id: 'w6', type: 'progress', title: 'Integration Health', order: 2, visible: true, config: { items: [
          { label: 'Shopify', value: 98, status: 'healthy' },
          { label: 'CRM', value: 85, status: 'healthy' },
          { label: 'Email', value: 45, status: 'warning' },
        ] } },
      ],
    },
    {
      id: 's3', title: 'Recent Activity', order: 3, visible: true, columns: 1,
      widgets: [
        { id: 'w7', type: 'activity', title: 'Activity Feed', order: 1, visible: true, config: { items: [
          { text: 'New conversation started by customer', time: '2 min ago', type: 'chat' },
          { text: 'Shopify integration synced 42 products', time: '15 min ago', type: 'integration' },
          { text: 'Dashboard config updated by admin', time: '1 hour ago', type: 'admin' },
          { text: 'AI model response time improved', time: '3 hours ago', type: 'system' },
        ] } },
      ],
    },
  ],
};

export const getStoredDashboardConfig = (): DashboardConfig => {
  const stored = localStorage.getItem('dashboardConfig');
  if (stored) return JSON.parse(stored);
  localStorage.setItem('dashboardConfig', JSON.stringify(mockDashboardConfig));
  return mockDashboardConfig;
};

export const saveDashboardConfig = (config: DashboardConfig) => {
  localStorage.setItem('dashboardConfig', JSON.stringify(config));
};
