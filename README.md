# Debales AI — Multi-Tenant AI Assistant

## 🚀 Overview
This is a full-stack multi-tenant AI Assistant application built as part of the Debales AI Full Stack Developer Internship Assignment. It features a chat interface with AI responses, integration simulations (Shopify & CRM), role-based access control, and a **config-driven admin dashboard** whose layout is rendered from a stored JSON config (simulating MongoDB).

## 🛠 Tech Stack
- **Frontend:** React 18 + TypeScript + Tailwind CSS + Vite
- **Backend:** Simulated service layer (Access → Services → Routes → Hooks → UI pattern)
- **Database:** LocalStorage-backed JSON config (simulating MongoDB document store)
- **AI:** Mock AI service with integration-aware responses (simulates Gemini/OpenRouter)
- **Charts:** Recharts for data visualization
- **Routing:** React Router v6 with protected routes

## 📦 Features
- **Multi-tenant architecture** — Projects act as tenant boundaries with scoped data
- **User authentication** — Demo login with role selection (Admin / Member)
- **Role-based access control** — Server-side authorization checks; admin-only dashboard
- **AI Chat Interface** — Real-time chat with step indicators (analyzing, calling integrations)
- **Integration simulation** — Shopify-style product catalog + CRM-style customer lookup, toggleable per project
- **Config-driven Admin Dashboard** — Widgets, sections, and layout driven by stored config; edit config to change the UI without code changes
- **Product instances** — Link AI products (Sales Assistant, Support Bot) to projects
- **Conversations** — Scoped to project and product instance

## ⚙️ Setup Instructions

1. Clone the repository:
```bash
git clone https://github.com/AASHIF2004/debales-ai-assistant.git
```

2. Install dependencies:
```bash
cd debales-ai-assistant
npm install
```

3. No `.env` file is required for the demo (all data is mocked/local).

4. Run the project:
```bash
npm run dev
```

5. Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🏗 Architecture

```
Access (pure rules) → Services (business logic) → Routes (thin) → Hooks (client) → UI
```

- **`src/lib/types.ts`** — Zod-aligned TypeScript types (User, Project, ProductInstance, Conversation, DashboardConfig)
- **`src/lib/auth-context.tsx`** — Authentication & authorization context (role checks, project access)
- **`src/lib/ai-service.ts`** — Controlled AI flow: checks integration toggles, generates step indicators, returns context-aware responses
- **`src/lib/mock-data.ts`** — Seed data for users, projects, product instances, conversations, and dashboard config
- **`src/pages/LoginPage.tsx`** — Demo login with user/role selection
- **`src/pages/ChatPage.tsx`** — Full chat shell with sidebar, project switcher, conversation list, and message UI
- **`src/pages/AdminDashboard.tsx`** — Config-driven dashboard rendering widgets from stored JSON config

### Multi-Tenant Model
- **Projects** = tenant boundary (e.g., "Acme Corp", "TechStart")
- **Product Instances** = AI products linked to a project (e.g., Sales Assistant for Acme)
- **Users** have roles (admin/member) and are associated with specific projects
- **Conversations & Messages** are scoped to a project + product instance

## 📌 Assumptions
- Mock AI responses are used (no real API key required for demo)
- Authentication is simulated with seed users ("Login as" flow)
- MongoDB is simulated via localStorage for the config-driven dashboard
- Integration data (Shopify products, CRM contacts) is mocked
- Authorization checks are enforced on the client (in a real app, these would be server-side)

## 🔧 Config-Driven Admin Dashboard

The admin dashboard reads its layout from a JSON config stored in localStorage (simulating a MongoDB document).

### How to verify config-driven behavior:
1. Login as **Aashif (Admin)**
2. Navigate to **Admin Dashboard** (sidebar link)
3. Click **Edit Config** to toggle widget/section visibility
4. Click **Save Config** — the dashboard re-renders based on the updated config
5. The raw JSON config is displayed at the bottom in edit mode

### Config schema:
```json
{
  "projectId": "p1",
  "title": "Admin Dashboard",
  "sections": [
    {
      "id": "s1",
      "title": "Key Metrics",
      "order": 1,
      "visible": true,
      "columns": 4,
      "widgets": [
        {
          "id": "w1",
          "type": "stat-card",
          "title": "Total Conversations",
          "order": 1,
          "visible": true,
          "config": { "value": "1,284", "change": "+12%", "trend": "up", "icon": "message" }
        }
      ]
    }
  ]
}
```

Editing this document (via the UI or directly in localStorage key `dashboardConfig`) changes the dashboard without any code changes.

## ▶️ How to Run
```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 🌐 Deployment
- **Vercel:** Connect GitHub repo → auto-deploys on push
- **Render:** Static site, build command `npm run build`, publish directory `dist`
- **Docker:** Use any Node.js image, run `npm install && npm run build`, serve `dist/` folder

## 👤 Author
- GitHub: [AASHIF2004](https://github.com/AASHIF2004)
