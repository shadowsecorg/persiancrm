import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

const activities = [
  {
    name: "شرکت آفتاب",
    action: "یک پروژه جدید ثبت کرد.",
    time: "۵ دقیقه پیش",
    avatar: "https://picsum.photos/200/200?random=1",
    initials: "شآ",
    aiHint: "company logo"
  },
  {
    name: "فروشگاه ستاره",
    action: "پرداخت فاکتور #INV-0021 را انجام داد.",
    time: "۱ ساعت پیش",
    avatar: "https://picsum.photos/200/200?random=2",
    initials: "فس",
    aiHint: "store logo"
  },
  {
    name: "تیم طراحی",
    action: "طرح اولیه کمپین بهاری را آپلود کرد.",
    time: "۳ ساعت پیش",
    avatar: "https://picsum.photos/200/200?random=3",
    initials: "ط",
    aiHint: "team avatar"
  },
  {
    name: "علی محمدی",
    action: "یک تیکت پشتیبانی جدید باز کرد.",
    time: "دیروز",
    avatar: "https://picsum.photos/200/200?random=4",
    initials: "عم",
    aiHint: "person avatar"
  },
  {
    name: "آژانس خلاقیت",
    action: "قرارداد همکاری را امضا کرد.",
    time: "۲ روز پیش",
    avatar: "https://picsum.photos/200/200?random=5",
    initials: "آخ",
    aiHint: "agency logo"
  },
]

export function ClientActivity() {
  return (
    <div className="space-y-6">
      {activities.map((activity, index) => (
        <div key={index} className="flex items-start gap-4">
          <Avatar className="h-9 w-9">
            <AvatarImage src={activity.avatar} alt={activity.name} data-ai-hint={activity.aiHint} />
            <AvatarFallback>{activity.initials}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="text-sm">
              <span className="font-semibold">{activity.name}</span>{" "}
              {activity.action}
            </p>
            <p className="text-xs text-muted-foreground">{activity.time}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
