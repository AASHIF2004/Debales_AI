export type UserRole = 'admin' | 'member';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  projectIds: string[];
}

export interface Project {
  id: string;
  name: string;
  slug: string;
  description: string;
  integrations: {
    shopify: boolean;
    crm: boolean;
  };
}

export interface ProductInstance {
  id: string;
  projectId: string;
  nameSpace: string;
  productType: 'ai-sales-assistant' | 'ai-support-bot';
  createdAt: string;
}

export interface Message {
  id: string;
  conversationId: string;
  role: 'user' | 'assistant' | 'step';
  content: string;
  timestamp: string;
}

export interface Conversation {
  id: string;
  projectId: string;
  productInstanceId: string;
  title: string;
  messages: Message[];
  createdAt: string;
}

export interface DashboardWidget {
  id: string;
  type: 'stat-card' | 'chart' | 'list' | 'progress' | 'activity';
  title: string;
  order: number;
  visible: boolean;
  config: Record<string, any>;
}

export interface DashboardSection {
  id: string;
  title: string;
  order: number;
  visible: boolean;
  columns: number;
  widgets: DashboardWidget[];
}

export interface DashboardConfig {
  projectId: string;
  title: string;
  sections: DashboardSection[];
}
