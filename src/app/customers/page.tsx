"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PlusCircle, MoreHorizontal } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

const initialCustomers = [
  { id: 1, name: "شرکت آفتاب", email: "contact@aftab.co", projects: 3, status: "فعال", avatar: "https://picsum.photos/200/200?random=1", initials: "شآ", aiHint: "company logo" },
  { id: 2, name: "فروشگاه ستاره", email: "info@setareh.shop", projects: 1, status: "فعال", avatar: "https://picsum.photos/200/200?random=2", initials: "فس", aiHint: "store logo" },
  { id: 3, name: "آژانس خلاقیت", email: "hello@creative.agency", projects: 5, status: "غیرفعال", avatar: "https://picsum.photos/200/200?random=5", initials: "آخ", aiHint: "agency logo" },
  { id: 4, name: "استارت‌آپ همراه", email: "support@hamrah.app", projects: 2, status: "فعال", avatar: "https://picsum.photos/200/200?random=6", initials: "اه", aiHint: "tech logo" },
  { id: 5, name: "گروه صنعتی نوین", email: "info@novin-ind.com", projects: 8, status: "فعال", avatar: "https://picsum.photos/200/200?random=7", initials: "گن", aiHint: "industry logo" },
];

export default function CustomersPage() {
  const [customers, setCustomers] = useState(initialCustomers);
  const [newCustomer, setNewCustomer] = useState({ name: '', email: '' });
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);

  const handleAddCustomer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCustomer.name || !newCustomer.email) return;

    const newId = Math.max(0, ...customers.map(c => c.id)) + 1;
    const initials = newCustomer.name.split(' ').map(n => n[0]).slice(0, 2).join('');
    
    setCustomers([...customers, {
      id: newId,
      ...newCustomer,
      projects: 0,
      status: "جدید",
      avatar: `https://picsum.photos/200/200?random=${newId}`,
      initials: initials,
      aiHint: "person avatar",
    }]);

    setNewCustomer({ name: '', email: '' });
    setIsAddDialogOpen(false);
  };
  
  const handleDeleteCustomer = (id: number) => {
    setCustomers(customers.filter(c => c.id !== id));
  }

  return (
    <div className="flex flex-col min-h-screen bg-muted/40 animate-fade-in">
      <header className="flex h-16 shrink-0 items-center justify-between border-b bg-background/80 backdrop-blur-sm px-6 sticky top-0 z-10">
        <h1 className="text-2xl font-semibold font-headline">مشتریان</h1>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <PlusCircle className="ml-2 h-4 w-4" />
              مشتری جدید
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>افزودن مشتری جدید</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddCustomer}>
              <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="name" className="text-right">نام</Label>
                  <Input id="name" value={newCustomer.name} onChange={(e) => setNewCustomer({...newCustomer, name: e.target.value})} className="col-span-3" placeholder="نام کامل مشتری"/>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="email" className="text-right">ایمیل</Label>
                  <Input id="email" type="email" value={newCustomer.email} onChange={(e) => setNewCustomer({...newCustomer, email: e.target.value})} className="col-span-3" placeholder="example@domain.com"/>
                </div>
              </div>
              <DialogFooter>
                <DialogClose asChild>
                  <Button type="button" variant="secondary">انصراف</Button>
                </DialogClose>
                <Button type="submit">افزودن</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </header>
      <main className="flex-1 space-y-6 p-6">
        <Card>
          <CardHeader>
            <CardTitle>لیست مشتریان</CardTitle>
            <CardDescription>مدیریت مشتریان فعال و غیرفعال.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>نام</TableHead>
                  <TableHead className="hidden md:table-cell">ایمیل</TableHead>
                  <TableHead className="hidden sm:table-cell">پروژه‌ها</TableHead>
                  <TableHead>وضعیت</TableHead>
                  <TableHead><span className="sr-only">Actions</span></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {customers.map((customer) => (
                  <TableRow key={customer.id} className="hover:bg-muted/50 transition-colors">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="h-9 w-9 border">
                            <AvatarImage src={customer.avatar} alt={customer.name} data-ai-hint={customer.aiHint} />
                            <AvatarFallback>{customer.initials}</AvatarFallback>
                        </Avatar>
                        <span className="font-medium">{customer.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="hidden md:table-cell">{customer.email}</TableCell>
                    <TableCell className="hidden sm:table-cell text-center">{customer.projects}</TableCell>
                    <TableCell>
                      <Badge variant={
                        customer.status === "فعال" ? "secondary" : customer.status === "غیرفعال" ? "outline" : "default"
                      }
                      className={`
                        ${customer.status === 'فعال' && 'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300'}
                        ${customer.status === 'غیرفعال' && 'bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300'}
                        ${customer.status === 'جدید' && 'bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300'}
                      `}>
                        {customer.status}
                      </Badge>
                    </TableCell>
                    <TableCell>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button aria-haspopup="true" size="icon" variant="ghost">
                                    <MoreHorizontal className="h-4 w-4" />
                                    <span className="sr-only">Toggle menu</span>
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>ویرایش</DropdownMenuItem>
                                 <AlertDialog>
                                    <AlertDialogTrigger asChild>
                                        <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-red-600 focus:text-red-600">حذف</DropdownMenuItem>
                                    </AlertDialogTrigger>
                                    <AlertDialogContent>
                                        <AlertDialogHeader>
                                        <AlertDialogTitle>آیا مطمئن هستید؟</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            این عمل قابل بازگشت نیست. با این کار مشتری '{customer.name}' برای همیشه حذف خواهد شد.
                                        </AlertDialogDescription>
                                        </AlertDialogHeader>
                                        <AlertDialogFooter>
                                        <AlertDialogCancel>انصراف</AlertDialogCancel>
                                        <AlertDialogAction onClick={() => handleDeleteCustomer(customer.id)} className="bg-red-600 hover:bg-red-700">حذف</AlertDialogAction>
                                        </AlertDialogFooter>
                                    </AlertDialogContent>
                                </AlertDialog>
                            </DropdownMenuContent>
                        </DropdownMenu>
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
