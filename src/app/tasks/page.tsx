import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { PlusCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const tasks = [
    { id: 1, title: "آماده‌سازی پروپوزال برای شرکت آفتاب", dueDate: "فردا", priority: "بالا", completed: false },
    { id: 2, title: "تماس با فروشگاه ستاره برای پیگیری", dueDate: "فردا", priority: "متوسط", completed: false },
    { id: 3, title: "طراحی پست‌های اینستاگرام کمپین تابستان", dueDate: "۳ روز دیگر", priority: "متوسط", completed: false },
    { id: 4, title: "ارسال گزارش هفتگی به استارت‌آپ همراه", dueDate: "۵ روز دیگر", priority: "پایین", completed: true },
    { id: 5, title: "جلسه بررسی ایده‌های جدید با تیم", dueDate: "هفته آینده", priority: "متوسط", completed: false },
];

const priorityStyles: { [key: string]: string } = {
  "بالا": "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
  "متوسط": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300",
  "پایین": "bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300",
};


export default function TasksPage() {
  return (
    <div className="flex flex-col min-h-screen bg-muted/40 animate-fade-in">
      <header className="flex h-16 shrink-0 items-center justify-between border-b bg-background/80 backdrop-blur-sm px-6 sticky top-0 z-10">
        <h1 className="text-2xl font-semibold font-headline">وظایف</h1>
        <Button disabled>
            <PlusCircle className="ml-2 h-4 w-4" />
            وظیفه جدید
        </Button>
      </header>
      <main className="flex-1 p-6">
        <Card>
            <CardHeader>
                <CardTitle>لیست وظایف</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {tasks.map((task) => (
                        <div key={task.id} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                            <Checkbox id={`task-${task.id}`} checked={task.completed} />
                            <div className="flex-1">
                                <label
                                    htmlFor={`task-${task.id}`}
                                    className={`text-sm font-medium leading-none ${
                                        task.completed ? "line-through text-muted-foreground" : ""
                                    }`}
                                >
                                    {task.title}
                                </label>
                                <p className="text-xs text-muted-foreground">{task.dueDate}</p>
                            </div>
                            <Badge variant="outline" className={priorityStyles[task.priority]}>{task.priority}</Badge>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
      </main>
    </div>
  );
}
