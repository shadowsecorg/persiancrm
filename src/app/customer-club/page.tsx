import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Star, TrendingUp, Gem, Trophy } from "lucide-react";

const clubMembers = [
  {
    id: 1,
    name: "شرکت آفتاب",
    avatar: "https://picsum.photos/200/200?random=1",
    initials: "شآ",
    aiHint: "company logo",
    points: 4500,
    level: "طلایی",
    nextLevelPoints: 5000,
    memberSince: "۱۴۰۱/۰۲/۱۰",
    bio: "پیشرو در ارائه خدمات ابری و میزبانی وب.",
  },
  {
    id: 2,
    name: "فروشگاه ستاره",
    avatar: "https://picsum.photos/200/200?random=2",
    initials: "فس",
    aiHint: "store logo",
    points: 1250,
    level: "نقره‌ای",
    nextLevelPoints: 2000,
    memberSince: "۱۴۰۲/۱۱/۰۱",
    bio: "عرضه‌کننده جدیدترین محصولات دیجیتال و لوازم جانبی.",
  },
  {
    id: 3,
    name: "آژانس خلاقیت",
    avatar: "https://picsum.photos/200/200?random=5",
    initials: "آخ",
    aiHint: "agency logo",
    points: 8500,
    level: "الماسی",
    nextLevelPoints: 10000,
    memberSince: "۱۴۰۰/۰۷/۱۵",
    bio: "متخصص در برندینگ، بازاریابی دیجیتال و کمپین‌های خلاقانه.",
  },
   {
    id: 4,
    name: "استارت‌آپ همراه",
    avatar: "https://picsum.photos/200/200?random=6",
    initials: "اه",
    aiHint: "tech logo",
    points: 600,
    level: "برنزی",
    nextLevelPoints: 1000,
    memberSince: "۱۴۰۳/۰۱/۲۰",
    bio: "توسعه‌دهنده اپلیکیشن‌های موبایل برای سبک زندگی بهتر.",
  },
];

const levelIcons: { [key: string]: React.ElementType } = {
    "برنزی": Trophy,
    "نقره‌ای": Star,
    "طلایی": Gem,
    "الماسی": Trophy,
};

const levelColors: { [key: string]: string } = {
    "برنزی": "text-orange-600 dark:text-orange-400",
    "نقره‌ای": "text-slate-500 dark:text-slate-400",
    "طلایی": "text-yellow-500 dark:text-yellow-400",
    "الماسی": "text-sky-500 dark:text-sky-400",
}


export default function CustomerClubPage() {
  return (
    <div className="flex flex-col min-h-screen bg-muted/40 animate-fade-in">
      <header className="flex h-16 shrink-0 items-center justify-between border-b bg-background/80 backdrop-blur-sm px-6 sticky top-0 z-10">
        <div className="flex items-center gap-2">
            <Trophy className="h-6 w-6 text-primary"/>
            <h1 className="text-2xl font-semibold font-headline">باشگاه مشتریان</h1>
        </div>
      </header>
      <main className="flex-1 space-y-6 p-6">
        <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight">سطح وفاداری مشتریان</h2>
            <p className="mt-4 text-lg text-muted-foreground">بررسی امتیازات و سطح مشتریان بر اساس فعالیت و تعامل آن‌ها.</p>
        </div>
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {clubMembers.map((member) => {
            const LevelIcon = levelIcons[member.level] || Star;
            const progressPercentage = (member.points / member.nextLevelPoints) * 100;

            return (
              <Card key={member.id} className="flex flex-col text-center p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1.5 transform-gpu">
                <div className="flex flex-col items-center mb-4">
                   <Avatar className="h-20 w-20 border-4 border-background shadow-md mb-3">
                      <AvatarImage src={member.avatar} alt={member.name} data-ai-hint={member.aiHint} />
                      <AvatarFallback className="text-2xl">{member.initials}</AvatarFallback>
                  </Avatar>
                  <CardTitle className="text-xl font-bold">{member.name}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">عضو از {member.memberSince}</p>
                </div>
                <CardContent className="flex-grow p-0 mt-2 space-y-4">
                  <p className="text-sm text-muted-foreground italic px-4">"{member.bio}"</p>
                  <div className="p-4 bg-muted/50 rounded-lg">
                    <div className="flex items-center justify-center gap-2">
                        <LevelIcon className={`h-6 w-6 ${levelColors[member.level]}`} />
                        <span className={`text-lg font-semibold ${levelColors[member.level]}`}>{member.level}</span>
                    </div>
                    <p className="font-bold text-2xl my-2">{member.points.toLocaleString()} <span className="text-sm text-muted-foreground">امتیاز</span></p>
                    <div className="text-right">
                        <p className="text-xs text-muted-foreground mb-1">امتیاز تا سطح بعد: {(member.nextLevelPoints - member.points).toLocaleString()}</p>
                        <Progress value={progressPercentage} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </main>
    </div>
  );
}
