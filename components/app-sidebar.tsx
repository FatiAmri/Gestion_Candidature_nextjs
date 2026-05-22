'use client';

import { LayoutDashboard, Users, Briefcase, Command } from 'lucide-react';
import { Sidebar, SidebarContent, SidebarHeader, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const items = [
  { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
  { title: 'Candidats', url: '/candidats', icon: Users },
  { title: 'Offers', url: '/offers', icon: Briefcase },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar>
      {/* 1. Zone du Logo */}
      <SidebarHeader className="h-16 flex items-center px-6 py-5 border-b border-sidebar-border">
        <Link href="/dashboard" className="flex items-center gap-2 font-bold text-xl text-gray-900 tracking-tight">
          <div className="flex h-7 w-7 items-center justify-center rounded-md bg-primary text-white">
            <Command className="h-4 w-4" />
          </div>
          <span>MonLogo</span>
        </Link>
      </SidebarHeader>

      {/* 2. Contenu de la navigation */}
      <SidebarContent className="mt-6 px-2"> 
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-4 mb-4">
            Gestion Candidatures
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu className="space-y-2"> 
              {items.map((item) => {
                const isActive = pathname === item.url || pathname.startsWith(`${item.url}/`);

                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <Link 
                        href={item.url} 
                        className={cn(
                          "flex items-center gap-3 px-4 py-2.5 rounded-md font-medium text-sm transition-all w-full",
                          isActive 
                            ? "bg-primary text-white font-semibold shadow-sm" // Style active
                            : "text-gray-600 hover:bg-gray-100 hover:text-gray-900" // Style normal
                        )}
                      >
                        <item.icon className={cn(
                          "h-5 w-5 shrink-0 transition-colors", 
                          isActive ? "text-white" : "text-gray-400"
                        )} />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}