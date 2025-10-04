import { Link, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { Star, Menu, X, Utensils, LogOut, LogIn } from "lucide-react";
import { useState } from "react";
import AuthModal from "@/components/auth/auth-modal";

export default function AppHeader() {
  const [location] = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const { user, logout } = useAuth();

  const { data: profile } = useQuery({
    queryKey: ["/api/profile"],
  });

  const navItems = [
    { href: "/donate", label: "Donate Food" },
    { href: "/find-food", label: "Find Food" },
    { href: "/map", label: "Map" },
    { href: "/leaderboard", label: "Leaderboard" },
    { href: "/auth-test", label: "Auth Test" },
  ];

  const isActive = (href: string) => location === href;

  const handleAuthClick = (mode: 'login' | 'register') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href="/" data-testid="link-home">
          <div className="flex items-center space-x-2 hover-elevate p-2 rounded-lg">
            <Utensils className="text-2xl text-primary" />
            <span className="text-xl font-bold">PlateShare</span>
          </div>
        </Link>
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} data-testid={`link-${item.label.toLowerCase().replace(" ", "-")}`}>
              <span className={`text-muted-foreground hover:text-foreground transition-colors px-2 py-1 rounded ${
                isActive(item.href) ? "text-foreground font-medium" : ""
              }`}>
                {item.label}
              </span>
            </Link>
          ))}
        </nav>
        
        {/* Desktop Actions */}
        <div className="hidden md:flex items-center space-x-4">
          {user ? (
            <>
              {profile && (
                <div className="flex items-center space-x-2 bg-muted px-3 py-1 rounded-full">
                  <Star className="text-secondary text-sm fill-current" />
                  <span className="text-sm font-medium" data-testid="text-user-points">
                    {profile.points.toLocaleString()} pts
                  </span>
                </div>
              )}
              <Button asChild data-testid="button-profile">
                <Link href="/profile">Profile</Link>
              </Button>
              <Button variant="outline" onClick={logout} data-testid="button-logout">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" onClick={() => handleAuthClick('login')} data-testid="button-login" className="border-primary text-primary hover:bg-primary hover:text-white">
                <LogIn className="mr-2 h-4 w-4" />
                Login
              </Button>
              <Button onClick={() => handleAuthClick('register')} data-testid="button-register" className="bg-primary text-white hover:bg-primary/90">
                Sign Up
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden hover-elevate p-2 rounded-lg"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          data-testid="button-mobile-menu"
        >
          {isMobileMenuOpen ? <X className="text-xl" /> : <Menu className="text-xl" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="container mx-auto px-4 py-4 space-y-4">
            {navItems.map((item) => (
              <Link 
                key={item.href} 
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                data-testid={`link-mobile-${item.label.toLowerCase().replace(" ", "-")}`}
              >
                <div className={`block px-3 py-2 hover-elevate rounded-lg ${
                  isActive(item.href) ? "bg-muted" : ""
                }`}>
                  {item.label}
                </div>
              </Link>
            ))}
            {user ? (
              <>
                {profile && (
                  <div className="flex items-center justify-between px-3 py-2">
                    <span>Points:</span>
                    <div className="flex items-center space-x-2">
                      <Star className="text-secondary text-sm fill-current" />
                      <span className="font-medium">{profile.points.toLocaleString()}</span>
                    </div>
                  </div>
                )}
                <Button asChild className="w-full" onClick={() => setIsMobileMenuOpen(false)}>
                  <Link href="/profile">Profile</Link>
                </Button>
                <Button variant="outline" className="w-full" onClick={() => { logout(); setIsMobileMenuOpen(false); }} data-testid="button-mobile-logout">
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" className="w-full border-primary text-primary hover:bg-primary hover:text-white" onClick={() => { handleAuthClick('login'); setIsMobileMenuOpen(false); }} data-testid="button-mobile-login">
                  <LogIn className="mr-2 h-4 w-4" />
                  Login
                </Button>
                <Button className="w-full bg-primary text-white hover:bg-primary/90" onClick={() => { handleAuthClick('register'); setIsMobileMenuOpen(false); }} data-testid="button-mobile-register">
                  Sign Up
                </Button>
              </>
            )}
          </div>
        </div>
      )}

      {/* Auth Modal */}
      <AuthModal 
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        defaultMode={authMode}
      />
    </header>
  );
}
