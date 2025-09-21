'use client';

import '@/app/globals.css';
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { LogOut, UserPlus } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { auth } from '@/lib/firebase';
import { useRouter, usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import AuthGuard from '@/components/AuthGuard';
import { Button } from '@/components/ui/button';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const handleLogout = async () => {
    await auth.signOut();
    router.push('/login');
  };

  const isAuthPage = pathname === '/login';

  return (
    <html lang="en">
      <body className={cn('min-h-screen bg-background font-sans antialiased')}>
        <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <Link href="/" className="flex items-center gap-3">
                <Image src="https://storage.googleapis.com/space-apps-assets/store_c25dnIYY6S/ypes7WMP8V-logo-search-grid-2x.png" alt="PII De-identification Streaming System Logo" width={48} height={48} />
              </Link>
              <div className="flex items-center gap-2">
                {loading ? (
                  <p>Loading...</p>
                ) : user ? (
                  <Button
                    onClick={handleLogout}
                    variant="outline"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </Button>
                ) : (
                  <>
                    <Button asChild variant="ghost">
                      <Link href="/login">
                        Sign In
                      </Link>
                    </Button>
                    <Button asChild>
                      <Link href="/login">
                        <UserPlus className="mr-2 h-4 w-4" />
                        Sign Up
                      </Link>
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        </header>
        <main className="flex-1">
          {isAuthPage ? children : <AuthGuard>{children}</AuthGuard>}
        </main>
      </body>
    </html>
  );
}
