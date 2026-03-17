"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Quote } from "@/lib/types";
import { getQuotes } from "@/lib/store";
import { formatCurrency, formatDate } from "@/lib/format";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const statusLabels: Record<string, string> = {
  draft: "Utkast",
  sent: "Skickad",
  accepted: "Accepterad",
  rejected: "Avvisad",
};

const statusVariants: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  draft: "secondary",
  sent: "outline",
  accepted: "default",
  rejected: "destructive",
};

export default function DashboardPage() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setQuotes(getQuotes());
  }, []);

  if (!mounted) return null;

  const thisMonth = quotes.filter((q) => {
    const d = new Date(q.created_at);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  });

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-navy">Mina offerter</h1>
          <p className="text-muted-foreground">
            Hantera och skapa nya offerter
          </p>
        </div>
        <Link href="/dashboard/ny-offert">
          <Button className="bg-navy hover:bg-navy-light">
            Skapa ny offert
          </Button>
        </Link>
      </div>

      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Totalt antal offerter
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-navy">{quotes.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Offerter denna månad
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-navy">{thisMonth.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Totalt värde
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-3xl font-bold text-navy">
              {formatCurrency(
                quotes.reduce((sum, q) => sum + (q.total_after_rot || 0), 0)
              )}
            </p>
          </CardContent>
        </Card>
      </div>

      {quotes.length === 0 ? (
        <Card className="text-center py-12">
          <CardContent>
            <div className="text-muted-foreground mb-4">
              <svg className="w-16 h-16 mx-auto mb-4 opacity-30" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m3.75 9v6m3-3H9m1.5-12H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
              </svg>
              <p className="text-lg font-medium">Inga offerter ännu</p>
              <p>Skapa din första offert för att komma igång</p>
            </div>
            <Link href="/dashboard/ny-offert">
              <Button className="bg-navy hover:bg-navy-light">
                Skapa din första offert
              </Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {quotes.map((quote) => (
            <Link key={quote.id} href={`/dashboard/offert/${quote.id}`}>
              <Card className="hover:shadow-md transition-shadow cursor-pointer mb-3">
                <CardContent className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 py-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono text-sm text-muted-foreground">
                        {quote.quote_number}
                      </span>
                      <Badge variant={statusVariants[quote.status]}>
                        {statusLabels[quote.status]}
                      </Badge>
                    </div>
                    <p className="font-medium truncate">
                      {quote.customer_name || "Ingen kund angiven"} —{" "}
                      {quote.job_type}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {formatDate(quote.created_at)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-navy">
                      {formatCurrency(quote.total_after_rot || 0)}
                    </p>
                    {quote.rot_deduction > 0 && (
                      <p className="text-xs text-muted-foreground">
                        efter ROT-avdrag
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
