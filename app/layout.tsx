"use client"; // Obligatoire pour utiliser usePathname

import { usePathname } from "next/navigation";
import { SidebarProvider, SidebarTrigger } from "../components/ui/sidebar";
import { AppSidebar } from "../components/app-sidebar";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css"; // Votre CSS global

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  // On vérifie si l'utilisateur est sur la page login ou register
  const isAuthPage = pathname === "/login" || pathname === "/register";

  // 1. Si c'est une page d'authentification, on affiche le contenu SANS Sidebar
  if (isAuthPage) {
    return (
      <html lang="fr" suppressHydrationWarning>
        <body suppressHydrationWarning={true} className="flex items-center justify-center p-4">
          <div className="w-full max-w-md"> 
            {children}
          </div>
          <Toaster position="top-right" richColors />
        </body>
      </html>
    );
  }

  // 2. Pour toutes les autres pages (candidats, offers, ...), on affiche AVEC la Sidebar
  return (
    <html lang="fr" suppressHydrationWarning>
      <body suppressHydrationWarning={true}>
        <SidebarProvider>
          <div className="flex min-h-screen w-full bg-gray-50">
            {/* La Sidebar s'affichera sur toutes les pages du site */}
            <AppSidebar />
            
            <main className="flex-1 p-8">
              <div className="flex items-center mb-6">
                <SidebarTrigger className="p-2 border rounded bg-white shadow-sm" />
              </div>
              {children}
            </main>
          </div>
        </SidebarProvider>
        <Toaster position="top-right" richColors />
      </body>
    </html>
  );
}