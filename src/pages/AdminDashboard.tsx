import { useState, useEffect } from 'react';
import { useAuth } from '@/lib/auth-context';
import { getStoredDashboardConfig, saveDashboardConfig } from '@/lib/mock-data';
import { DashboardConfig, DashboardWidget, DashboardSection } from '@/lib/types';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MessageSquare, Users, Clock, Star, TrendingUp, TrendingDown, Activity, Settings2, Eye, EyeOff, Save, Github } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

const iconMap: Record<string, any> = { message: MessageSquare, users: Users, clock: Clock, star: Star };

const StatCardWidget = ({ widget }: { widget: DashboardWidget }) => {
  const Icon = iconMap[widget.config.icon] || Activity;
  const isUp = widget.config.trend === 'up';
  return (
    <div className="glass-card rounded-xl p-5 animate-slide-up">
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
          <Icon className="w-5 h-5 text-primary" />
        </div>
        <div className={`flex items-center gap-1 text-xs font-medium ${isUp ? 'text-green-500' : 'text-red-500'}`}>
          {isUp ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
          {widget.config.change}
        </div>
      </div>
      <div className="text-2xl font-bold text-foreground">{widget.config.value}</div>
      <div className="text-sm text-muted-foreground mt-1">{widget.title}</div>
    </div>
  );
};

const ChartWidget = ({ widget }: { widget: DashboardWidget }) => (
  <div className="glass-card rounded-xl p-5 animate-slide-up">
    <h3 className="font-semibold text-foreground mb-4">{widget.title}</h3>
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={widget.config.data}>
        <XAxis dataKey="name" tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
        <YAxis tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
        <Tooltip contentStyle={{ background: 'hsl(var(--card))', border: '1px solid hsl(var(--border))', borderRadius: '8px' }} />
        <Bar dataKey="value" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </div>
);

const ProgressWidget = ({ widget }: { widget: DashboardWidget }) => (
  <div className="glass-card rounded-xl p-5 animate-slide-up">
    <h3 className="font-semibold text-foreground mb-4">{widget.title}</h3>
    <div className="space-y-4">
      {widget.config.items?.map((item: any, i: number) => (
        <div key={i}>
          <div className="flex justify-between text-sm mb-1.5">
            <span className="text-foreground font-medium">{item.label}</span>
            <span className="text-muted-foreground">{item.value}%</span>
          </div>
          <div className="h-2 rounded-full bg-muted overflow-hidden">
            <div className={`h-full rounded-full transition-all ${item.value > 80 ? 'bg-green-500' : item.value > 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
              style={{ width: `${item.value}%` }} />
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ActivityWidget = ({ widget }: { widget: DashboardWidget }) => (
  <div className="glass-card rounded-xl p-5 animate-slide-up">
    <h3 className="font-semibold text-foreground mb-4">{widget.title}</h3>
    <div className="space-y-3">
      {widget.config.items?.map((item: any, i: number) => (
        <div key={i} className="flex items-start gap-3 py-2 border-b border-border last:border-0">
          <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
          <div className="flex-1">
            <p className="text-sm text-foreground">{item.text}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{item.time}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const renderWidget = (widget: DashboardWidget) => {
  if (!widget.visible) return null;
  switch (widget.type) {
    case 'stat-card': return <StatCardWidget key={widget.id} widget={widget} />;
    case 'chart': return <ChartWidget key={widget.id} widget={widget} />;
    case 'progress': return <ProgressWidget key={widget.id} widget={widget} />;
    case 'activity': return <ActivityWidget key={widget.id} widget={widget} />;
    default: return null;
  }
};

const AdminDashboard = () => {
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const [config, setConfig] = useState<DashboardConfig>(getStoredDashboardConfig());
  const [editMode, setEditMode] = useState(false);

  useEffect(() => {
    if (!isAdmin) navigate('/');
  }, [isAdmin, navigate]);

  const toggleWidgetVisibility = (sectionId: string, widgetId: string) => {
    setConfig(prev => ({
      ...prev,
      sections: prev.sections.map(s =>
        s.id === sectionId
          ? { ...s, widgets: s.widgets.map(w => w.id === widgetId ? { ...w, visible: !w.visible } : w) }
          : s
      ),
    }));
  };

  const toggleSectionVisibility = (sectionId: string) => {
    setConfig(prev => ({
      ...prev,
      sections: prev.sections.map(s => s.id === sectionId ? { ...s, visible: !s.visible } : s),
    }));
  };

  const saveConfig = () => {
    saveDashboardConfig(config);
    setEditMode(false);
  };

  if (!isAdmin) return null;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/')} className="p-2 rounded-lg hover:bg-muted transition">
            <ArrowLeft className="w-5 h-5 text-foreground" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-foreground">{config.title}</h1>
            <p className="text-sm text-muted-foreground">Config-driven dashboard — edit config to change layout</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <a href="https://github.com/AASHIF2004" target="_blank" rel="noopener noreferrer"
            className="p-2 rounded-lg hover:bg-muted transition text-muted-foreground hover:text-foreground">
            <Github className="w-5 h-5" />
          </a>
          {editMode ? (
            <button onClick={saveConfig} className="flex items-center gap-2 px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium hover:opacity-90 transition">
              <Save className="w-4 h-4" /> Save Config
            </button>
          ) : (
            <button onClick={() => setEditMode(true)} className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-foreground text-sm font-medium hover:bg-muted transition">
              <Settings2 className="w-4 h-4" /> Edit Config
            </button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto p-6 space-y-8">
        {config.sections
          .sort((a, b) => a.order - b.order)
          .map(section => (
            <section key={section.id} className={`${!section.visible && !editMode ? 'hidden' : ''} animate-fade-in`}>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-foreground">{section.title}</h2>
                {editMode && (
                  <button onClick={() => toggleSectionVisibility(section.id)}
                    className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border transition ${section.visible ? 'border-primary/30 text-primary bg-primary/5' : 'border-border text-muted-foreground'}`}>
                    {section.visible ? <Eye className="w-3 h-3" /> : <EyeOff className="w-3 h-3" />}
                    {section.visible ? 'Visible' : 'Hidden'}
                  </button>
                )}
              </div>

              {section.visible && (
                <div className={`grid gap-4 ${section.columns === 4 ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4' : section.columns === 2 ? 'grid-cols-1 lg:grid-cols-2' : 'grid-cols-1'}`}>
                  {section.widgets
                    .sort((a, b) => a.order - b.order)
                    .map(widget => (
                      <div key={widget.id} className="relative">
                        {editMode && (
                          <button onClick={() => toggleWidgetVisibility(section.id, widget.id)}
                            className={`absolute top-2 right-2 z-10 p-1.5 rounded-md transition ${widget.visible ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'}`}>
                            {widget.visible ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                          </button>
                        )}
                        <div className={`${!widget.visible ? 'opacity-30' : ''}`}>
                          {renderWidget({ ...widget, visible: true })}
                        </div>
                      </div>
                    ))}
                </div>
              )}
            </section>
          ))}

        {editMode && (
          <div className="glass-card rounded-xl p-5 border-dashed border-2 border-primary/30">
            <h3 className="font-semibold text-foreground mb-2">📝 Config-Driven Dashboard</h3>
            <p className="text-sm text-muted-foreground mb-3">
              This dashboard is rendered from a JSON config (simulating MongoDB). Toggle widget/section visibility above and save to update the stored config.
            </p>
            <pre className="text-xs bg-muted/50 rounded-lg p-4 overflow-auto max-h-64 text-muted-foreground">
              {JSON.stringify(config, null, 2)}
            </pre>
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
