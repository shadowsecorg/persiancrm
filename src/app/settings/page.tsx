
"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { Switch } from "@/components/ui/switch";

export default function SettingsPage() {
    const { toast } = useToast();
    const [profile, setProfile] = useState({ name: "کاربر نمونه", email: "user@example.com" });
    
    const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setProfile(prev => ({...prev, [id]: value}));
    }

    const handleSaveChanges = () => {
        // Here you would typically send data to a server
        toast({
            title: "موفقیت‌آمیز!",
            description: "تغییرات شما با موفقیت ذخیره شد.",
            variant: "default",
            className: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 border-green-300"
        });
    }

  return (
    <div className="flex flex-col min-h-screen bg-muted/40 animate-fade-in">
      <header className="flex h-16 shrink-0 items-center border-b bg-background/80 backdrop-blur-sm px-6 sticky top-0 z-10">
        <h1 className="text-2xl font-semibold font-headline">تنظیمات</h1>
      </header>
      <main className="flex-1 p-6">
        <Tabs defaultValue="profile" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="profile">پروفایل</TabsTrigger>
            <TabsTrigger value="team">تیم</TabsTrigger>
            <TabsTrigger value="billing">پرداخت</TabsTrigger>
            <TabsTrigger value="notifications">اعلان‌ها</TabsTrigger>
          </TabsList>
          
          <TabsContent value="profile">
            <Card>
              <CardHeader>
                <CardTitle>پروفایل کاربری</CardTitle>
                <CardDescription>اطلاعات شخصی خود را ویرایش کنید.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">نام</Label>
                  <Input id="name" value={profile.name} onChange={handleProfileChange} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">ایمیل</Label>
                  <Input id="email" type="email" value={profile.email} onChange={handleProfileChange} />
                </div>
                <Separator />
                 <div className="space-y-2">
                  <Label htmlFor="current-password">رمز عبور فعلی</Label>
                  <Input id="current-password" type="password" />
                </div>
                 <div className="space-y-2">
                  <Label htmlFor="new-password">رمز عبور جدید</Label>
                  <Input id="new-password" type="password" />
                </div>
                <Button onClick={handleSaveChanges}>ذخیره تغییرات</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="team">
             <Card>
              <CardHeader>
                <CardTitle>مدیریت تیم</CardTitle>
                <CardDescription>اعضای تیم خود را اضافه یا حذف کنید و سطح دسترسی آن‌ها را مدیریت کنید.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>این بخش در حال توسعه است. به زودی می‌توانید اعضای تیم خود را در اینجا مدیریت کنید.</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="billing">
             <Card>
              <CardHeader>
                <CardTitle>اطلاعات پرداخت</CardTitle>
                <CardDescription>روش پرداخت و تاریخچه فاکتورها را مشاهده و مدیریت کنید.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                 <p>این بخش در حال توسعه است. به زودی می‌توانید اطلاعات پرداخت خود را در اینجا مدیریت کنید.</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications">
             <Card>
              <CardHeader>
                <CardTitle>تنظیمات اعلان‌ها</CardTitle>
                <CardDescription>نحوه دریافت اعلان‌ها را برای رویدادهای مختلف مشخص کنید.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <Label htmlFor="new-customer-notification">مشتری جدید</Label>
                        <p className="text-sm text-muted-foreground">دریافت اعلان هنگام ثبت‌نام مشتری جدید.</p>
                    </div>
                    <Switch id="new-customer-notification" defaultChecked />
                </div>
                 <div className="flex items-center justify-between">
                    <div>
                        <Label htmlFor="invoice-paid-notification">پرداخت صورتحساب</Label>
                        <p className="text-sm text-muted-foreground">دریافت اعلان هنگام پرداخت موفق یک صورتحساب.</p>
                    </div>
                    <Switch id="invoice-paid-notification" defaultChecked />
                </div>
                 <div className="flex items-center justify-between">
                    <div>
                        <Label htmlFor="task-deadline-notification">ددلاین وظیفه</Label>
                        <p className="text-sm text-muted-foreground">یادآوری نزدیک شدن به ددلاین وظایف.</p>
                    </div>
                    <Switch id="task-deadline-notification" />
                </div>
                 <Button onClick={handleSaveChanges}>ذخیره تنظیمات اعلان</Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
