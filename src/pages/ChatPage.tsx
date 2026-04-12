import { useState, useRef, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import { mockConversations, mockProductInstances, mockProjects } from '@/lib/mock-data';
import { generateAIResponse } from '@/lib/ai-service';
import { Conversation, Message, ProductInstance } from '@/lib/types';
import { Send, Plus, MessageSquare, Bot, User, Settings, LogOut, Shield, ChevronDown, Zap, Github } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const ChatPage = () => {
  const { user, currentProject, logout, isAdmin, selectProject } = useAuth();
  const navigate = useNavigate();
  const [conversations, setConversations] = useState<Conversation[]>(mockConversations);
  const [activeConvId, setActiveConvId] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showProjectMenu, setShowProjectMenu] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const projectConversations = conversations.filter(c => c.projectId === currentProject?.id);
  const activeConv = conversations.find(c => c.id === activeConvId);
  const projectInstances = mockProductInstances.filter(pi => pi.projectId === currentProject?.id);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConv?.messages]);

  const handleSend = async () => {
    if (!input.trim() || !currentProject || isLoading) return;

    let convId = activeConvId;
    const newMsg: Message = {
      id: `m-${Date.now()}`, conversationId: convId || '', role: 'user',
      content: input, timestamp: new Date().toISOString(),
    };

    if (!convId) {
      const newConv: Conversation = {
        id: `c-${Date.now()}`, projectId: currentProject.id,
        productInstanceId: projectInstances[0]?.id || '',
        title: input.slice(0, 40), messages: [newMsg], createdAt: new Date().toISOString(),
      };
      newMsg.conversationId = newConv.id;
      setConversations(prev => [...prev, newConv]);
      convId = newConv.id;
      setActiveConvId(convId);
    } else {
      setConversations(prev => prev.map(c => c.id === convId ? { ...c, messages: [...c.messages, newMsg] } : c));
    }

    setInput('');
    setIsLoading(true);

    try {
      const { steps, answer } = await generateAIResponse(input, currentProject);
      const newMessages: Message[] = [];
      for (const step of steps) {
        newMessages.push({ id: `m-${Date.now()}-${Math.random()}`, conversationId: convId!, role: 'step', content: step, timestamp: new Date().toISOString() });
      }
      newMessages.push({ id: `m-${Date.now()}-ai`, conversationId: convId!, role: 'assistant', content: answer, timestamp: new Date().toISOString() });

      setConversations(prev => prev.map(c => c.id === convId ? { ...c, messages: [...c.messages, ...newMessages] } : c));
    } finally {
      setIsLoading(false);
    }
  };

  const userProjects = mockProjects.filter(p => user?.projectIds.includes(p.id));

  return (
    <div className="h-screen flex bg-background">
      {/* Sidebar */}
      <div className="w-72 bg-sidebar flex flex-col border-r border-sidebar-border">
        <div className="p-4 border-b border-sidebar-border">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
              <Bot className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-semibold text-sidebar-foreground text-sm">Debales AI</span>
          </div>

          {/* Project Selector */}
          <div className="relative">
            <button
              onClick={() => setShowProjectMenu(!showProjectMenu)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-sidebar-accent text-sidebar-accent-foreground text-sm hover:bg-sidebar-accent/80 transition"
            >
              <span className="truncate">{currentProject?.name || 'Select Project'}</span>
              <ChevronDown className="w-4 h-4 shrink-0" />
            </button>
            {showProjectMenu && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-sidebar-accent rounded-lg border border-sidebar-border shadow-xl z-10">
                {userProjects.map(p => (
                  <button key={p.id} onClick={() => { selectProject(p.id); setShowProjectMenu(false); setActiveConvId(null); }}
                    className={`w-full text-left px-3 py-2 text-sm hover:bg-sidebar-primary/20 transition ${p.id === currentProject?.id ? 'text-sidebar-primary' : 'text-sidebar-foreground'}`}>
                    {p.name}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="p-3">
          <button onClick={() => setActiveConvId(null)}
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg gradient-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition">
            <Plus className="w-4 h-4" /> New Chat
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-3 space-y-1">
          {projectConversations.map(conv => (
            <button key={conv.id} onClick={() => setActiveConvId(conv.id)}
              className={`w-full text-left px-3 py-2.5 rounded-lg text-sm transition truncate ${conv.id === activeConvId ? 'bg-sidebar-accent text-sidebar-primary' : 'text-sidebar-foreground hover:bg-sidebar-accent/50'}`}>
              <MessageSquare className="w-3.5 h-3.5 inline mr-2 opacity-50" />
              {conv.title}
            </button>
          ))}
        </div>

        <div className="p-3 border-t border-sidebar-border space-y-1">
          {currentProject?.integrations && (
            <div className="px-3 py-2 text-xs text-sidebar-foreground/60">
              <span className="font-medium block mb-1">Integrations:</span>
              <span className={`inline-block mr-2 ${currentProject.integrations.shopify ? 'text-green-400' : 'text-red-400'}`}>
                ● Shopify
              </span>
              <span className={`inline-block ${currentProject.integrations.crm ? 'text-green-400' : 'text-red-400'}`}>
                ● CRM
              </span>
            </div>
          )}
          {isAdmin && (
            <button onClick={() => navigate('/admin')}
              className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-sidebar-foreground hover:bg-sidebar-accent transition">
              <Shield className="w-4 h-4" /> Admin Dashboard
            </button>
          )}
          <button onClick={logout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-sidebar-foreground hover:bg-sidebar-accent transition">
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
          <a href="https://github.com/AASHIF2004" target="_blank" rel="noopener noreferrer"
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-accent transition">
            <Github className="w-4 h-4" /> GitHub
          </a>
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {activeConv ? (
          <>
            <div className="px-6 py-4 border-b border-border flex items-center gap-3">
              <MessageSquare className="w-5 h-5 text-primary" />
              <h2 className="font-semibold text-foreground">{activeConv.title}</h2>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {activeConv.messages.map(msg => (
                <div key={msg.id} className={`animate-slide-up ${msg.role === 'user' ? 'flex justify-end' : msg.role === 'step' ? 'flex justify-center' : 'flex justify-start'}`}>
                  {msg.role === 'step' ? (
                    <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted text-muted-foreground text-sm">
                      <Zap className="w-3.5 h-3.5" /> {msg.content}
                    </div>
                  ) : (
                    <div className={`max-w-[70%] flex gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'gradient-primary text-primary-foreground'}`}>
                        {msg.role === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                      </div>
                      <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${msg.role === 'user' ? 'bg-primary text-primary-foreground rounded-br-md' : 'glass-card text-foreground rounded-bl-md'}`}>
                        {msg.content.split(/(\*\*.*?\*\*)/).map((part, i) =>
                          part.startsWith('**') && part.endsWith('**')
                            ? <strong key={i}>{part.slice(2, -2)}</strong>
                            : part
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ))}
              {isLoading && (
                <div className="flex gap-3 animate-fade-in">
                  <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center">
                    <Bot className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <div className="glass-card px-4 py-3 rounded-2xl rounded-bl-md">
                    <div className="flex gap-1.5">
                      <div className="w-2 h-2 rounded-full bg-primary animate-pulse-dot" style={{ animationDelay: '0s' }} />
                      <div className="w-2 h-2 rounded-full bg-primary animate-pulse-dot" style={{ animationDelay: '0.3s' }} />
                      <div className="w-2 h-2 rounded-full bg-primary animate-pulse-dot" style={{ animationDelay: '0.6s' }} />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-4 border-t border-border">
              <div className="max-w-3xl mx-auto flex gap-3">
                <input value={input} onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && !e.shiftKey && handleSend()}
                  placeholder="Type your message..." disabled={isLoading}
                  className="flex-1 px-4 py-3 rounded-xl border border-input bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm" />
                <button onClick={handleSend} disabled={isLoading || !input.trim()}
                  className="px-4 py-3 rounded-xl gradient-primary text-primary-foreground disabled:opacity-50 hover:opacity-90 transition">
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 animate-fade-in">
            <div className="w-20 h-20 rounded-2xl gradient-primary flex items-center justify-center mb-6">
              <Bot className="w-10 h-10 text-primary-foreground" />
            </div>
            <h2 className="text-2xl font-bold gradient-text mb-2">Welcome to {currentProject?.name}</h2>
            <p className="text-muted-foreground max-w-md">
              Start a new conversation or select an existing one from the sidebar.
              {currentProject?.integrations.shopify && ' Try asking about products!'}
              {currentProject?.integrations.crm && ' Try asking about customers!'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatPage;
