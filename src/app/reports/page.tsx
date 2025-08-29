
"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PlusCircle, TrendingUp, Users, DollarSign, Activity } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CampaignPerformanceChart } from "@/components/dashboard/campaign-performance-chart";
import { RevenueStreamsChart } from "@/components/dashboard/revenue-streams-chart";

export default function ReportsPage() {
    const [isReportDialogOpen, setIsReportDialogOpen] = useState(false);

    const handleAddReport = () => {
        setIsReportDialogOpen(false);
    }

  return (
    <div className="flex flex-col min-h-screen bg-muted/40 animate-fade-in">
      <header className="flex h-16 shrink-0 items-center justify-between border-b bg-background/80 backdrop-blur-sm px-6 sticky top-0 z-10">
        <h1 className="text-2xl font-semibold font-headline">گزارشات</h1>
        <Dialog open={isReportDialogOpen} onOpenChange={setIsReportDialogOpen}>
          <DialogTrigger asChild>
            <Button>
                <PlusCircle className="ml-2 h-4 w-4" />
                گزارش جدید
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>ایجاد گزارش جدید</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="report-name" className="text-right">نام گزارش</Label>
                <Input id="report-name" className="col-span-3" placeholder="مثلا: گزارش فروش ماهانه"/>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="report-type" className="text-right">نوع</Label>
                <Input id="report-type" className="col-span-3" placeholder="مثلا: مالی، عملکرد"/>
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary">انصراف</Button>
              </DialogClose>
              <Button type="submit" onClick={handleAddReport}>ایجاد</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </header>
      <main className="flex-1 space-y-6 p-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">نرخ رشد مشتری</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+۱۵.۲٪</div>
              <p className="text-xs text-muted-foreground">نسبت به ماه گذشته</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">درآمد کل</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">۲۵۰،۰۰۰،۰۰۰ ت</div>
              <p className="text-xs text-muted-foreground">سال مالی جاری</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">بهترین کمپین</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">کمپین تابستان</div>
              <p className="text-xs text-muted-foreground">بالاترین نرخ بازگشت سرمایه</p>
            </CardContent>
          </Card>
           <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">فعالیت پروژه</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">۳۲ پروژه فعال</div>
              <p className="text-xs text-muted-foreground">۵ پروژه در این هفته تکمیل شد</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
          <Card className="lg:col-span-4">
            <CardHeader>
              <CardTitle>عملکرد کمپین</CardTitle>
              <CardDescription>مقایسه عملکرد کمپین‌ها در پلتفرم‌های مختلف.</CardDescription>
            </CardHeader>
            <CardContent className="pl-2">
              <CampaignPerformanceChart />
            </CardContent>
          </Card>
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>جریان‌های درآمدی</CardTitle>
              <CardDescription>سهم هر کانال در درآمد کلی.</CardDescription>
            </CardHeader>
            <CardContent>
              <RevenueStreamsChart />
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
