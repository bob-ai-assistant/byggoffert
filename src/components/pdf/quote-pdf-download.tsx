"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Quote } from "@/lib/types";

export function QuotePDFDownload({ quote }: { quote: Quote }) {
  const [loading, setLoading] = useState(false);

  const handleDownload = async () => {
    setLoading(true);
    try {
      const { pdf } = await import("@react-pdf/renderer");
      const { QuotePDFDocument } = await import("./quote-pdf-document");

      const blob = await pdf(<QuotePDFDocument quote={quote} />).toBlob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `offert-${quote.quote_number}.pdf`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch (err) {
      console.error("PDF generation failed:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button variant="outline" size="sm" disabled={loading} onClick={handleDownload}>
      {loading ? "Skapar PDF..." : "Ladda ner PDF"}
    </Button>
  );
}
