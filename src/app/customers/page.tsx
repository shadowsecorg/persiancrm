import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const customers = [
  {
    name: "شرکت آفتاب",
    email: "contact@aftab.co",
    projects: 3,
    status: "فعال",
    avatar: "https://picsum.photos/200/200?random=1",
    initials: "شآ",
    aiHint: "company logo"
  },
  {
    name: "فروشگاه ستاره",
    email: "info@setareh.shop",
    projects: 1,
    status: "فعال",
    avatar: "https://picsum.photos/200/200?random=2",
    initials: "فس",
    aiHint: "store logo"
  },
  {
    name: "آژانس خلاقیت",
    email: "hello@creative.agency",
    projects: 5,
    status: "غیرفعال",
    avatar: "https://picsum.photos/200/200?random=5",
    initials: "آخ",
    aiHint: "agency logo"
  },
  {
      name: "استارت‌آپ همراه",
      email: "support@hamrah.app",
      projects: 2,
      status: "فعال",
      avatar: "https://picsum.photos/200/200?random=6",
      initials: "اه",
      aiHint: "tech logo"
  },
];

export default function CustomersPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex h-16 shrink-0 items-center justify-between border-b bg-background/80 backdrop-blur-sm px-6 sticky top-0 z-10">
        <h1 className="text-2xl font-semibold font-headline">مشتریان</h1>
        <Button>+ مشتری جدید</Button>
      </header>
      <main className="flex-1 space-y-6 p-6">
        <Card>
          <CardHeader>
            <CardTitle>لیست مشتریان</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>نام</TableHead>
                  <TableHead>ایمیل</TableHead>
                  <TableHead>پروژه‌ها</TableHead>
                  <TableHead>وضعیت</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {customers.map((customer, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9">
                            <AvatarImage src={customer.avatar} alt={customer.name} data-ai-hint={customer.aiHint} />
                            <AvatarFallback>{customer.initials}</AvatarFallback>
                        </Avatar>
                        <span>{customer.name}</span>
                      </div>
                    </TableCell>
                    <TableCell>{customer.email}</TableCell>
                    <TableCell>{customer.projects}</TableCell>
                    <TableCell>
                      <Badge variant={customer.status === "فعال" ? "secondary" : "outline"}>
                        {customer.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
