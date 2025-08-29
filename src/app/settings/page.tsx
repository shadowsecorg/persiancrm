import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export default function SettingsPage() {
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
                  <Input id="name" defaultValue="کاربر نمونه" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">ایمیل</Label>
                  <Input id="email" type="email" defaultValue="user@example.com" />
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
                <Button>ذخیره تغییرات</Button>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="team">
             <Card>
              <CardHeader>
                <CardTitle>مدیریت تیم</CardTitle>
                <CardDescription>اعضای تیم خود را اضافه یا حذف کنید.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>این بخش در حال توسعه است.</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="billing">
             <Card>
              <CardHeader>
                <CardTitle>اطلاعات پرداخت</CardTitle>
                <CardDescription>روش پرداخت و تاریخچه فاکتورها را مشاهده کنید.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>این بخش در حال توسعه است.</p>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="notifications">
             <Card>
              <CardHeader>
                <CardTitle>تنظیمات اعلان‌ها</CardTitle>
                <CardDescription>نحوه دریافت اعلان‌ها را مشخص کنید.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>این بخش در حال توسعه است.</p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}