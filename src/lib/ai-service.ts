import { Project } from './types';

const mockShopifyData = [
  { name: 'Premium Widget', price: '$29.99', stock: 142 },
  { name: 'Pro Gadget', price: '$49.99', stock: 89 },
  { name: 'Ultra Device', price: '$99.99', stock: 34 },
];

const mockCRMData = [
  { customer: 'Alice Smith', status: 'Active', lastContact: '2 days ago' },
  { customer: 'Bob Jones', status: 'Lead', lastContact: '1 week ago' },
];

export interface AIResponse {
  steps: string[];
  answer: string;
}

export const generateAIResponse = async (
  message: string,
  project: Project
): Promise<AIResponse> => {
  const steps: string[] = [];
  const lowerMsg = message.toLowerCase();

  // Simulate integration checks
  if (project.integrations.shopify && (lowerMsg.includes('product') || lowerMsg.includes('order') || lowerMsg.includes('shop'))) {
    steps.push('🔍 Querying Shopify integration...');
  }
  if (project.integrations.crm && (lowerMsg.includes('customer') || lowerMsg.includes('contact') || lowerMsg.includes('crm'))) {
    steps.push('📋 Checking CRM records...');
  }
  steps.push('🤖 Generating AI response...');

  // Simulate delay
  await new Promise(r => setTimeout(r, 1500));

  let answer = '';

  if (lowerMsg.includes('product') && project.integrations.shopify) {
    answer = `Here are the current products from your Shopify store:\n\n${mockShopifyData.map(p => `• **${p.name}** — ${p.price} (${p.stock} in stock)`).join('\n')}\n\nWould you like to know more about any of these?`;
  } else if (lowerMsg.includes('customer') && project.integrations.crm) {
    answer = `Here are recent CRM contacts:\n\n${mockCRMData.map(c => `• **${c.customer}** — ${c.status} (Last contact: ${c.lastContact})`).join('\n')}\n\nNeed details on any customer?`;
  } else if (lowerMsg.includes('help')) {
    answer = `I can help you with:\n\n${project.integrations.shopify ? '• **Products & Orders** — Search catalog, check order status\n' : ''}${project.integrations.crm ? '• **Customer Info** — Look up contacts, check status\n' : ''}• **General Questions** — Ask me anything!\n\nWhat would you like to know?`;
  } else {
    answer = `Thanks for your message! I'm the AI assistant for **${project.name}**. I can help with ${project.integrations.shopify ? 'product inquiries, ' : ''}${project.integrations.crm ? 'customer lookups, ' : ''}and general questions. How can I assist you today?`;
  }

  return { steps, answer };
};
