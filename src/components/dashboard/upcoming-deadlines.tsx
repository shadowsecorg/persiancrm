import { Badge } from "@/components/ui/badge"

const deadlines = [
  {
    project: "کمپین تبلیغاتی عید نوروز",
    client: "شرکت بهاران",
    date: "۳ روز دیگر",
    priority: "بالا",
  },
  {
    project: "ارائه طرح اولیه وبسایت",
    client: "فروشگاه امید",
    date: "۱ هفته دیگر",
    priority: "متوسط",
  },
  {
    project: "تحویل گزارش سئو ماهانه",
    client: "استارت‌آپ همراه",
    date: "۲ هفته دیگر",
    priority: "پایین",
  },
  {
    project: "ضبط پادکست فصل جدید",
    client: "رسانه نوین",
    date: "۳ هفته دیگر",
    priority: "متوسط",
  },
]

const priorityVariants: { [key: string]: "destructive" | "secondary" | "outline" } = {
  "بالا": "destructive",
  "متوسط": "secondary",
  "پایین": "outline",
}

export function UpcomingDeadlines() {
  return (
    <div className="space-y-4">
      {deadlines.map((deadline, index) => (
        <div key={index} className="flex items-center justify-between gap-4 p-3 rounded-lg hover:bg-muted">
          <div className="flex-1">
            <p className="font-semibold text-sm">{deadline.project}</p>
            <p className="text-xs text-muted-foreground">{deadline.client}</p>
          </div>
          <div className="flex flex-col items-end gap-1 text-xs">
            <span>{deadline.date}</span>
            <Badge variant={priorityVariants[deadline.priority]} className="text-xs font-normal">{deadline.priority}</Badge>
          </div>
        </div>
      ))}
    </div>
  )
}
