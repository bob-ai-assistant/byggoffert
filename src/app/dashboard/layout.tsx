import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-secondary/30">
      <header className="border-b bg-white sticky top-0 z-50">
        <div className="container mx-auto px-4 h-14 flex items-center justify-between">
          <Link href="/dashboard" className="flex items-center gap-2">
            <div className="w-7 h-7 bg-navy rounded-md flex items-center justify-center">
              <span className="text-white font-bold text-xs">BO</span>
            </div>
            <span className="font-bold text-lg text-navy">ByggOffert</span>
          </Link>
          <nav className="flex items-center gap-3">
            <Link href="/dashboard/ny-offert">
              <Button size="sm" className="bg-navy hover:bg-navy-light">
                + Ny offert
              </Button>
            </Link>
          </nav>
        </div>
      </header>
      <main className="container mx-auto px-4 py-8">{children}</main>
    </div>
  );
}
