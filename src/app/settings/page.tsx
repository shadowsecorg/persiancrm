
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
import { PlusCircle, MoreHorizontal, Trash2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";

const teamMembers = [
    { id: 1, name: "مریم رضایی", email: "maryam@example.com", role: "مدیر", avatar: "https://picsum.photos/100/100?random=15" },
    { id: 2, name: "علی اکبری", email: "ali@example.com", role: "عضو تیم", avatar: "https://picsum.photos/100/100?random=16" },
    { id: 3, name: "سارا حسینی", email: "sara@example.com", role: "مشاهده‌گر", avatar: "https://picsum.photos/100/100?random=17" },
];

export default function SettingsPage() {
    const { toast } = useToast();
    const [profile, setProfile] = useState({ name: "کاربر نمونه", email: "user@example.com" });
    const [isInviteDialogOpen, setIsInviteDialogOpen] = useState(false);
    
    const handleProfileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { id, value } = e.target;
        setProfile(prev => ({...prev, [id]: value}));
    }

    const handleSaveChanges = () => {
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
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                    <CardTitle>مدیریت تیم</CardTitle>
                    <CardDescription>اعضای تیم خود را اضافه یا حذف کنید و سطح دسترسی آن‌ها را مدیریت کنید.</CardDescription>
                </div>
                 <Dialog open={isInviteDialogOpen} onOpenChange={setIsInviteDialogOpen}>
                  <DialogTrigger asChild>
                    <Button>
                        <PlusCircle className="ml-2 h-4 w-4" />
                        دعوت عضو جدید
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                        <DialogTitle>دعوت عضو جدید به تیم</DialogTitle>
                        <DialogDescription>ایمیل و سطح دسترسی عضو جدید را مشخص کنید.</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-2">
                        <div className="space-y-2">
                            <Label htmlFor="invite-email">آدرس ایمیل</Label>
                            <Input id="invite-email" type="email" placeholder="user@example.com" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="invite-role">سطح دسترسی</Label>
                             <Select>
                                <SelectTrigger id="invite-role">
                                    <SelectValue placeholder="انتخاب کنید" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="admin">مدیر</SelectItem>
                                    <SelectItem value="member">عضو تیم</SelectItem>
                                    <SelectItem value="viewer">مشاهده‌گر</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <DialogFooter>
                        <DialogClose asChild><Button variant="outline">انصراف</Button></DialogClose>
                        <Button onClick={() => setIsInviteDialogOpen(false)}>ارسال دعوت‌نامه</Button>
                    </DialogFooter>
                  </DialogContent>
                 </Dialog>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                    {teamMembers.map((member) => (
                        <div key={member.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-muted/50">
                            <div className="flex items-center gap-4">
                                <Avatar>
                                    <AvatarImage src={member.avatar} />
                                    <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                                </Avatar>
                                <div>
                                    <p className="font-semibold">{member.name}</p>
                                    <p className="text-sm text-muted-foreground">{member.email}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <p className="text-sm text-muted-foreground">{member.role}</p>
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon">
                                            <MoreHorizontal className="h-4 w-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent>
                                        <DropdownMenuItem>تغییر سطح دسترسی</DropdownMenuItem>
                                        <DropdownMenuItem className="text-red-600">حذف از تیم</DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="billing">
             <Card>
              <CardHeader>
                <CardTitle>اطلاعات پرداخت</CardTitle>
                <CardDescription>روش پرداخت و تاریخچه فاکتورها را مشاهده و مدیریت کنید.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                    <h3 className="text-lg font-medium mb-2">روش پرداخت</h3>
                    <Card className="p-4 flex items-center justify-between">
                       <div className="flex items-center gap-3">
                            <div className="bg-gray-200 p-2 rounded-md">
                                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6 text-gray-600"><rect width="20" height="14" x="2" y="5" rx="2"/><line x1="2" x2="22" y1="10" y2="10"/></svg>
                            </div>
                            <div>
                                <p className="font-semibold">Visa **** 4242</p>
                                <p className="text-sm text-muted-foreground">انقضا: ۰۶/۲۶</p>
                            </div>
                       </div>
                       <Button variant="outline" size="sm">تغییر</Button>
                    </Card>
                </div>
                <div>
                     <h3 className="text-lg font-medium mb-2">تاریخچه پرداخت</h3>
                     <p className="text-sm text-muted-foreground">برای مشاهده تاریخچه کامل پرداخت‌ها به صفحه <a href="/invoices" className="text-primary underline">صورتحساب‌ها</a> مراجعه کنید.</p>
                </div>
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

    