import { Outlet, Link, useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Trophy, Settings, BarChart3, Users } from 'lucide-react';

const Layout = () => {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-secondary/30">
      {/* Header */}
      <header className="bg-gradient-primary text-primary-foreground shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center space-x-3">
              <div className="bg-accent p-2 rounded-lg">
                <Trophy className="h-6 w-6 text-accent-foreground" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Sleeper Scout</h1>
                <p className="text-sm text-primary-foreground/80">Available Players Tracker</p>
              </div>
            </Link>

            <nav className="flex space-x-2">
              <Button
                variant={isActive('/') ? "secondary" : "ghost"}
                size="sm"
                asChild
              >
                <Link to="/" className="flex items-center space-x-2">
                  <BarChart3 className="h-4 w-4" />
                  <span className="hidden sm:inline">Dashboard</span>
                </Link>
              </Button>
              <Button
                variant={isActive('/settings') ? "secondary" : "ghost"}
                size="sm"
                asChild
              >
                <Link to="/settings" className="flex items-center space-x-2">
                  <Settings className="h-4 w-4" />
                  <span className="hidden sm:inline">Settings</span>
                </Link>
              </Button>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-6">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-muted border-t mt-12">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between space-y-2 sm:space-y-0">
            <p className="text-sm text-muted-foreground">
              © 2024 Sleeper Scout. Track available players in your fantasy league.
            </p>
            <div className="flex items-center space-x-2 text-sm text-muted-foreground">
              <span>Powered by</span>
              <span className="font-medium text-team-accent">Sleeper API</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;