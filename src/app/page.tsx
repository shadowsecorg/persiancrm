import { BarChart3, FolderKanban, Users, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CampaignPerformanceChart } from "@/components/dashboard/campaign-performance-chart";
import { RevenueStreamsChart } from "@/components/dashboard/revenue-streams-chart";
import { ClientActivity } from "@/components/dashboard/client-activity";
import { UpcomingDeadlines } from "@/components/dashboard/upcoming-deadlines";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex h-16 shrink-0 items-center justify-between border-b bg-background/80 backdrop-blur-sm px-6 sticky top-0 z-10">
        <h1 className="text-2xl font-semibold font-headline">داشبورد</h1>
        <Button>+ کمپین جدید</Button>
      </header>
      <main className="flex-1 space-y-6 p-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">مجموع درآمد</CardTitle>
              <Wallet className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">۱۲۰،۰۰۰،۰۰۰ تومان</div>
              <p className="text-xs text-muted-foreground">۲۱٪+ از ماه گذشته</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">مشتریان فعال</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">+۲۴</div>
              <p className="text-xs text-muted-foreground">۱۰٪+ از ماه گذشته</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">کمپین‌های فعال</CardTitle>
              <FolderKanban className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">۱۱</div>
              <p className="text-xs text-muted-foreground">۲+ از هفته گذشته</p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">نرخ تبدیل</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">۱۲.۵٪</div>
              <p className="text-xs text-muted-foreground">۱.۲٪+ از ماه گذشته</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
          <Card className="lg:col-span-4">
            <CardHeader>
              <CardTitle>عملکرد کمپین</CardTitle>
            </CardHeader>
            <CardContent className="pl-2">
              <CampaignPerformanceChart />
            </CardContent>
          </Card>
          <Card className="lg:col-span-3">
            <CardHeader>
              <CardTitle>جریان‌های درآمدی</CardTitle>
            </CardHeader>
            <CardContent>
              <RevenueStreamsChart />
            </CardContent>
          </Card>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
            <Card className="lg:col-span-4">
                <CardHeader>
                    <CardTitle>فعالیت‌های اخیر مشتریان</CardTitle>
                </CardHeader>
                <CardContent>
                    <ClientActivity />
                </CardContent>
            </Card>
            <Card className="lg:col-span-3">
                <CardHeader>
                    <CardTitle>ددلاین‌های پیش‌رو</CardTitle>
                </CardHeader>
                <CardContent>
                    <UpcomingDeadlines />
                </CardContent>
            </Card>
        </div>
      </main>
    </div>
  );
}
