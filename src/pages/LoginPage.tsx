import { useAuth } from '@/lib/auth-context';
import { mockUsers } from '@/lib/mock-data';
import { Bot, LogIn, Github } from 'lucide-react';

const LoginPage = () => {
  const { login } = useAuth();

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md animate-fade-in">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl gradient-primary mb-4">
            <Bot className="w-8 h-8 text-primary-foreground" />
          </div>
          <h1 className="text-3xl font-bold gradient-text">Debales AI</h1>
          <p className="text-muted-foreground mt-2">Multi-tenant AI Assistant Platform</p>
        </div>

        <div className="glass-card rounded-2xl p-6 space-y-4">
          <h2 className="text-lg font-semibold text-foreground">Select a user to continue</h2>
          <p className="text-sm text-muted-foreground">Demo authentication — choose a role to explore</p>

          <div className="space-y-3 pt-2">
            {mockUsers.map(user => (
              <button
                key={user.id}
                onClick={() => login(user.id)}
                className="w-full flex items-center gap-4 p-4 rounded-xl border border-border hover:border-primary/50 hover:bg-primary/5 transition-all group"
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${user.role === 'admin' ? 'gradient-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}`}>
                  {user.name[0]}
                </div>
                <div className="flex-1 text-left">
                  <div className="font-medium text-foreground">{user.name}</div>
                  <div className="text-xs text-muted-foreground">{user.email}</div>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${user.role === 'admin' ? 'bg-primary/10 text-primary' : 'bg-secondary text-muted-foreground'}`}>
                  {user.role}
                </span>
                <LogIn className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
              </button>
            ))}
          </div>
        </div>

        <div className="text-center mt-6">
          <a
            href="https://github.com/AASHIF2004"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
          >
            <Github className="w-4 h-4" />
            github.com/AASHIF2004
          </a>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
