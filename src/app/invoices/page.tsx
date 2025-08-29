
"use client"
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { PlusCircle, Download } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const invoices = [
    { id: "INV-001", customer: "شرکت آفتاب", date: "۱۴۰۳/۰۴/۰۱", amount: "۵,۰۰۰,۰۰۰ تومان", status: "پرداخت شده" },
    { id: "INV-002", customer: "فروشگاه ستاره", date: "۱۴۰۳/۰۴/۰۵", amount: "۲,۵۰۰,۰۰۰ تومان", status: "در انتظار پرداخت" },
    { id: "INV-003", customer: "آژانس خلاقیت", date: "۱۴۰۳/۰۴/۰۸", amount: "۱۰,۰۰۰,۰۰۰ تومان", status: "پرداخت شده" },
    { id: "INV-004", customer: "استارت‌آپ همراه", date: "۱۴۰۳/۰۴/۱۲", amount: "۱,۲۰۰,۰۰۰ تومان", status: "دیرکرد" },
    { id: "INV-005", customer: "شرکت آفتاب", date: "۱۴۰۳/۰۴/۱۵", amount: "۳,۰۰۰,۰۰۰ تومان", status: "در انتظار پرداخت" },
];

const statusStyles: { [key: string]: string } = {
    "پرداخت شده": "bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300",
    "در انتظار پرداخت": "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/40 dark:text-yellow-300",
    "دیرکرد": "bg-red-100 text-red-800 dark:bg-red-900/40 dark:text-red-300",
};


export default function InvoicesPage() {
  const [isInvoiceDialogOpen, setIsInvoiceDialogOpen] = useState(false);

  const handleAddInvoice = () => {
    setIsInvoiceDialogOpen(false);
  }

  return (
    <div className="flex flex-col min-h-screen bg-muted/40 animate-fade-in">
      <header className="flex h-16 shrink-0 items-center justify-between border-b bg-background/80 backdrop-blur-sm px-6 sticky top-0 z-10">
        <h1 className="text-2xl font-semibold font-headline">صورتحساب‌ها</h1>
         <Dialog open={isInvoiceDialogOpen} onOpenChange={setIsInvoiceDialogOpen}>
          <DialogTrigger asChild>
            <Button>
                <PlusCircle className="ml-2 h-4 w-4" />
                صورتحساب جدید
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>صدور صورتحساب جدید</DialogTitle>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="inv-customer" className="text-right">مشتری</Label>
                <Input id="inv-customer" className="col-span-3" placeholder="نام مشتری"/>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="inv-amount" className="text-right">مبلغ</Label>
                <Input id="inv-amount" type="text" className="col-span-3" placeholder="به تومان"/>
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="secondary">انصراف</Button>
              </DialogClose>
              <Button type="submit" onClick={handleAddInvoice}>صدور</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </header>
      <main className="flex-1 space-y-6 p-6">
        <Card>
            <CardHeader>
                <CardTitle>لیست صورتحساب‌ها</CardTitle>
                <CardDescription>تاریخچه و وضعیت تمام صورتحساب‌های صادر شده.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>شماره فاکتور</TableHead>
                            <TableHead>مشتری</TableHead>
                            <TableHead>تاریخ</TableHead>
                            <TableHead>مبلغ</TableHead>
                            <TableHead>وضعیت</TableHead>
                            <TableHead className="text-left">عملیات</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {invoices.map((invoice) => (
                            <TableRow key={invoice.id}>
                                <TableCell className="font-medium">{invoice.id}</TableCell>
                                <TableCell>{invoice.customer}</TableCell>
                                <TableCell>{invoice.date}</TableCell>
                                <TableCell>{invoice.amount}</TableCell>
                                <TableCell>
                                    <Badge variant="outline" className={statusStyles[invoice.status]}>
                                        {invoice.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-left">
                                    <Button variant="ghost" size="icon">
                                        <Download className="h-4 w-4 text-muted-foreground" />
                                    </Button>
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
