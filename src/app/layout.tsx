import type { Metadata } from 'next';
import './globals.css';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from '@/components/ui/sidebar';
import { Toaster } from '@/components/ui/toaster';
import { BarChart3, Calendar, FolderKanban, LayoutDashboard, LogOut, Receipt, Settings, Users, Star, Trophy } from 'lucide-react';
import Link from 'next/link';
import { SidebarProvider } from '@/components/ui/sidebar';

export const metadata: Metadata = {
  title: 'سامانه پیگیری مشتریان',
  description: 'یک سامانه جامع برای پیگیری و مدیریت مشتریان',
};

const Logo = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-7 w-7 text-primary"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Vazirmatn:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <SidebarProvider>
          <div className="flex">
            <Sidebar side="right" className="border-l">
              <SidebarHeader className="p-4">
                <div className="flex items-center gap-3">
                  <Logo />
                  <h1 className="font-headline text-xl font-bold">سامانه مشتریان</h1>
                </div>
              </SidebarHeader>
              <SidebarContent>
                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild tooltip="داشبورد">
                      <Link href="/"><LayoutDashboard /><span>داشبورد</span></Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild tooltip="مشتریان">
                      <Link href="/customers"><Users /><span>مشتریان</span></Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild tooltip="باشگاه مشتریان">
                      <Link href="/customer-club"><Trophy /><span>باشگاه مشتریان</span></Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild tooltip="پروژه‌ها">
                      <Link href="/projects"><FolderKanban /><span>پروژه‌ها</span></Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild tooltip="صورتحساب‌ها">
                      <Link href="/invoices"><Receipt /><span>صورتحساب‌ها</span></Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild tooltip="گزارشات">
                      <Link href="/reports"><BarChart3 /><span>گزارشات</span></Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <SidebarMenuButton asChild tooltip="وظایف">
                      <Link href="/tasks"><Calendar /><span>وظایف</span></Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarContent>
              <SidebarFooter className="p-2 border-t">
                <SidebarMenu>
                  <SidebarMenuItem>
                      <SidebarMenuButton asChild tooltip="تنظیمات">
                          <Link href="/settings"><Settings /><span>تنظیمات</span></Link>
                      </SidebarMenuButton>
                  </SidebarMenuItem>
                  <SidebarMenuItem>
                    <div className="flex w-full items-center gap-3 p-2 rounded-md">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src="https://picsum.photos/100/100" alt="کاربر" data-ai-hint="person face" />
                        <AvatarFallback>ک</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 flex flex-col">
                        <span className="font-semibold text-sm">کاربر نمونه</span>
                        <span className="text-xs text-muted-foreground">user@example.com</span>
                      </div>
                      <Button variant="ghost" size="icon" aria-label="خروج">
                        <LogOut className="w-4 h-4"/>
                      </Button>
                    </div>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarFooter>
            </Sidebar>
            <main className="flex-1">
              {children}
            </main>
          </div>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
