"use client"
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, MoreHorizontal } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const projects = {
  todo: [
    { id: 1, title: "طراحی وبسایت جدید", customer: "فروشگاه ستاره", team: ["https://picsum.photos/32/32?random=10", "https://picsum.photos/32/32?random=11"] },
    { id: 2, title: "کمپین تبلیغاتی تابستان", customer: "شرکت آفتاب", team: ["https://picsum.photos/32/32?random=12"] },
  ],
  inProgress: [
    { id: 3, title: "توسعه اپلیکیشن موبایل", customer: "استارت‌آپ همراه", team: ["https://picsum.photos/32/32?random=10", "https://picsum.photos/32/32?random=13", "https://picsum.photos/32/32?random=14"] },
  ],
  done: [
    { id: 4, title: "برندینگ و هویت بصری", customer: "آژانس خلاقیت", team: ["https://picsum.photos/32/32?random=11", "https://picsum.photos/32/32?random=14"] },
    { id: 5, title: "گزارش سئو سه ماهه", customer: "گروه صنعتی نوین", team: ["https://picsum.photos/32/32?random=12"] },
  ],
};

const columnTitles = {
  todo: "برای انجام (To-Do)",
  inProgress: "در حال انجام (In Progress)",
  done: "انجام شده (Done)",
};

export default function ProjectsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-muted/40 animate-fade-in">
      <header className="flex h-16 shrink-0 items-center justify-between border-b bg-background/80 backdrop-blur-sm px-6 sticky top-0 z-10">
        <h1 className="text-2xl font-semibold font-headline">پروژه‌ها</h1>
        <Button disabled>
          <PlusCircle className="ml-2 h-4 w-4" />
          پروژه جدید
        </Button>
      </header>
      <main className="flex-1 p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {(Object.keys(projects) as Array<keyof typeof projects>).map((status) => (
            <div key={status} className="flex flex-col gap-4">
                <h2 className="font-semibold text-lg">{columnTitles[status]} <Badge variant="secondary" className="mr-2">{projects[status].length}</Badge></h2>
                <div className="flex flex-col gap-4">
                {projects[status].map((project) => (
                    <Card key={project.id} className="hover:shadow-md transition-shadow duration-300">
                    <CardHeader className="flex flex-row items-center justify-between p-4">
                        <CardTitle className="text-base font-medium">{project.title}</CardTitle>
                        <MoreHorizontal className="h-5 w-5 text-muted-foreground cursor-pointer" />
                    </CardHeader>
                    <CardContent className="p-4 pt-0">
                        <p className="text-sm text-muted-foreground mb-4">{project.customer}</p>
                        <div className="flex items-center justify-between">
                        <div className="flex -space-x-2">
                            {project.team.map((member, index) => (
                                <Avatar key={index} className="h-8 w-8 border-2 border-card">
                                    <AvatarImage src={member} alt="Member" />
                                    <AvatarFallback>U</AvatarFallback>
                                </Avatar>
                            ))}
                        </div>
                        </div>
                    </CardContent>
                    </Card>
                ))}
                </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
