'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, MessageSquare, User, Heart, Menu, LogIn, UserPlus, LogOut, LayoutDashboard } from 'lucide-react';
import { Button } from './ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from './ui/sheet';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { useAuth } from '../contexts/AuthContext';
import * as VisuallyHidden from '@radix-ui/react-visually-hidden';
import {useRouter} from 'next/navigation';

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isAuthenticated, logout } = useAuth();
  const unreadMessages = 3; // Mock unread count

  const navItems = [
    { path: '/', label: 'Accueil', icon: Home },
    { path: '/listings', label: 'Annonces', icon: Heart },
    ...(isAuthenticated ? [
      { path: '/chat', label: 'Messages', icon: MessageSquare, badge: unreadMessages },
      { path: '/profile', label: 'Profil', icon: User },
    ] : []),
  ];

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-white">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="rounded-lg bg-blue-600 p-2">
            <Home className="h-5 w-5 text-white" />
          </div>
          <span className="text-xl font-bold">LocaServices</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-4">
          <nav className="flex items-center gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.path;
              return (
                <Button
                  key={item.path}
                  asChild
                  variant={isActive ? 'default' : 'ghost'}
                  className="relative gap-2"
                >
                  <Link href={item.path}>
                    <Icon className="h-4 w-4" />
                    {item.label}
                    {item.badge && item.badge > 0 && (
                      <Badge className="absolute -right-1 -top-1 h-5 w-5 rounded-full p-0 flex items-center justify-center">
                        {item.badge}
                      </Badge>
                    )}
                  </Link>
                </Button>
              );
            })}
          </nav>

          {/* Auth Buttons */}
          {isAuthenticated ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                  <Avatar>
                    <AvatarImage src={user?.avatar} alt={user?.name} />
                    <AvatarFallback>{user?.name[0]}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>
                  <div>
                    <p className="font-medium">{user?.name}</p>
                    <p className="text-xs text-gray-500">{user?.email}</p>
                    <Badge variant="secondary" className="mt-1">
                      {user?.userType === 'provider' ? 'Prestataire' : 'Client'}
                    </Badge>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                {user?.userType === 'provider' && (
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard" className="cursor-pointer">
                      <LayoutDashboard className="mr-2 h-4 w-4" />
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem asChild>
                  <Link href="/profile" className="cursor-pointer">
                    <User className="mr-2 h-4 w-4" />
                    Mon profil
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="cursor-pointer text-red-600">
                  <LogOut className="mr-2 h-4 w-4" />
                  Déconnexion
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <div className="flex items-center gap-2">
              <Button asChild variant="ghost" className="gap-2">
                <Link href="/login">
                  <LogIn className="h-4 w-4" />
                  Connexion
                </Link>
              </Button>
              <Button asChild className="gap-2">
                <Link href="/Signup">
                  <UserPlus className="h-4 w-4" />
                  Inscription
                </Link>
              </Button>
            </div>
          )}
        </div>

        {/* Mobile Navigation */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Ouvrir le menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right">
            <VisuallyHidden.Root>
              <SheetTitle>Menu de navigation</SheetTitle>
              <SheetDescription>Navigation principale du site</SheetDescription>
            </VisuallyHidden.Root>
            <nav className="flex flex-col gap-4 mt-8">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.path;
                return (
                  <Button
                    key={item.path}
                    asChild
                    variant={isActive ? 'default' : 'ghost'}
                    className="w-full justify-start gap-2 relative"
                  >
                    <Link href={item.path}>
                      <Icon className="h-4 w-4" />
                      {item.label}
                      {item.badge && item.badge > 0 && (
                        <Badge className="ml-auto">
                          {item.badge}
                        </Badge>
                      )}
                    </Link>
                  </Button>
                );
              })}

              <div className="border-t pt-4 mt-4">
                {isAuthenticated ? (
                  <>
                    {user?.userType === 'provider' && (
                      <Button asChild variant="ghost" className="w-full justify-start gap-2 mb-2">
                        <Link href="/dashboard">
                          <LayoutDashboard className="h-4 w-4" />
                          Dashboard
                        </Link>
                      </Button>
                    )}
                    <Button
                      variant="ghost"
                      className="w-full justify-start gap-2 text-red-600"
                      onClick={handleLogout}
                    >
                      <LogOut className="h-4 w-4" />
                      Déconnexion
                    </Button>
                  </>
                ) : (
                  <>
                    <Button asChild variant="ghost" className="w-full justify-start gap-2 mb-2">
                      <Link href="/login">
                        <LogIn className="h-4 w-4" />
                        Connexion
                      </Link>
                    </Button>
                    <Button asChild className="w-full justify-start gap-2">
                      <Link href="/Signup">
                        <UserPlus className="h-4 w-4" />
                        Inscription
                      </Link>
                    </Button>
                  </>
                )}
              </div>
            </nav>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}