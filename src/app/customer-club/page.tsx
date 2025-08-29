import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Star, Award, Gem, Medal } from "lucide-react";

const tiers = [
  {
    name: "برنزی",
    icon: Medal,
    description: "دسترسی به تخفیف‌های پایه و محتوای عمومی.",
    bgColor: "bg-orange-100 dark:bg-orange-900/40",
    textColor: "text-orange-600 dark:text-orange-300"
  },
  {
    name: "نقره‌ای",
    icon: Award,
    description: "پشتیبانی سریع‌تر و دسترسی به وبینارهای اختصاصی.",
    bgColor: "bg-slate-200 dark:bg-slate-700/40",
    textColor: "text-slate-600 dark:text-slate-300"
  },
  {
    name: "طلایی",
    icon: Star,
    description: "مدیر حساب اختصاصی و دعوت به رویدادهای ویژه.",
    bgColor: "bg-yellow-100 dark:bg-yellow-900/40",
    textColor: "text-yellow-600 dark:text-yellow-300"
  },
  {
    name: "الماسی",
    icon: Gem,
    description: "مشاوره استراتژیک و بالاترین سطح اولویت در خدمات.",
    bgColor: "bg-sky-100 dark:bg-sky-900/40",
    textColor: "text-sky-600 dark:text-sky-300"
  },
];

export default function CustomerClubPage() {
  return (
    <div className="flex flex-col min-h-screen bg-muted/40 animate-fade-in">
      <header className="flex h-16 shrink-0 items-center justify-between border-b bg-background/80 backdrop-blur-sm px-6 sticky top-0 z-10">
        <div className="flex items-center gap-2">
            <Star className="h-6 w-6 text-primary"/>
            <h1 className="text-2xl font-semibold font-headline">باشگاه مشتریان</h1>
        </div>
      </header>
      <main className="flex-1 space-y-6 p-6">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight">به باشگاه مشتریان ما خوش آمدید!</h2>
            <p className="mt-4 text-lg text-muted-foreground">ما برای وفاداری شما ارزش قائلیم. از مزایای عضویت خود لذت ببرید.</p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {tiers.map((tier) => (
            <Card key={tier.name} className="flex flex-col items-center text-center p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-2">
              <div className={`p-4 rounded-full ${tier.bgColor} mb-4`}>
                <tier.icon className={`h-10 w-10 ${tier.textColor}`} />
              </div>
              <CardHeader className="p-0">
                <CardTitle className="text-xl font-bold">{tier.name}</CardTitle>
              </CardHeader>
              <CardContent className="p-0 mt-2">
                <CardDescription>{tier.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}