import { Button } from "@/components/ui/button";

export default function ReportsPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <header className="flex h-16 shrink-0 items-center justify-between border-b bg-background/80 backdrop-blur-sm px-6 sticky top-0 z-10">
        <h1 className="text-2xl font-semibold font-headline">گزارشات</h1>
        <Button>+ گزارش جدید</Button>
      </header>
      <main className="flex-1 flex items-center justify-center">
        <p>صفحه گزارشات در حال ساخت است.</p>
      </main>
    </div>
  );
}
