import type { Metadata } from 'next';
import './globals.css';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Sidebar, SidebarContent, SidebarFooter, SidebarHeader, SidebarInset, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarProvider } from '@/components/ui/sidebar';
import { Toaster } from '@/components/ui/toaster';
import { BarChart3, Calendar, FolderKanban, LayoutDashboard, LogOut, Receipt, Settings, Users } from 'lucide-react';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'AdAgencyOS',
  description: 'سیستم عامل جامع برای آژانس‌های تبلیغاتی',
};

const Logo = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-7 w-7 text-primary"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M6 12.3562V9.64375C6 9.07923 6.31295 8.56375 6.80491 8.27137L11.1951 5.72863C11.6871 5.43625 12.3129 5.43625 12.8049 5.72863L17.1951 8.27137C17.6871 8.56375 18 9.07923 18 9.64375V12.3562C18 12.9208 17.6871 13.4362 17.1951 13.7286L12.8049 16.2714C12.3129 16.5637 11.6871 16.5637 11.1951 16.2714L6.80491 13.7286C6.31295 13.4362 6 12.9208 6 12.3562Z"
      stroke="currentColor"
      strokeWidth="2"
    />
    <path
      d="M12 19L12 16"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 8L12 5"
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
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Vazirmatn:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <SidebarProvider>
          <Sidebar side="right" variant="sidebar" className="border-l">
            <SidebarHeader className="p-4">
              <div className="flex items-center gap-3">
                <Logo />
                <h1 className="font-headline text-xl font-bold">AdAgencyOS</h1>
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
          <SidebarInset>
            {children}
          </SidebarInset>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
