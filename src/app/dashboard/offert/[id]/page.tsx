"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Quote } from "@/lib/types";
import { getQuote, saveQuote } from "@/lib/store";
import { formatCurrency, formatDate } from "@/lib/format";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { QuotePDFDownload } from "@/components/pdf/quote-pdf-download";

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

export default function QuoteViewPage() {
  const params = useParams();
  const router = useRouter();
  const [quote, setQuote] = useState<Quote | null>(null);
  const [mounted, setMounted] = useState(false);
  const [editingCell, setEditingCell] = useState<{
    row: number;
    field: string;
  } | null>(null);
  const [editValue, setEditValue] = useState("");

  useEffect(() => {
    setMounted(true);
    const id = params.id as string;
    const found = getQuote(id);
    if (found) {
      setQuote(found);
    }
  }, [params.id]);

  if (!mounted) return null;

  if (!quote) {
    return (
      <div className="text-center py-20">
        <p className="text-muted-foreground mb-4">Offerten hittades inte</p>
        <Button variant="outline" onClick={() => router.push("/dashboard")}>
          Tillbaka till dashboard
        </Button>
      </div>
    );
  }

  const data = quote.quote_data;

  const startEdit = (row: number, field: string, value: number) => {
    setEditingCell({ row, field });
    setEditValue(String(value));
  };

  const saveEdit = () => {
    if (!editingCell || !quote) return;
    const { row, field } = editingCell;
    const numValue = parseFloat(editValue) || 0;

    const updatedMoment = { ...data.arbetsmoment[row] };
    (updatedMoment as Record<string, unknown>)[field] = numValue;

    // Recalculate row totals
    updatedMoment.material_totalt =
      updatedMoment.antal * updatedMoment.material_pris;
    updatedMoment.arbets_totalt =
      updatedMoment.arbets_timmar * updatedMoment.arbets_pris_per_timme;
    updatedMoment.totalt =
      updatedMoment.material_totalt + updatedMoment.arbets_totalt;

    const newMoment = [...data.arbetsmoment];
    newMoment[row] = updatedMoment;

    // Recalculate summary
    const materialTotalt = newMoment.reduce(
      (s, m) => s + m.material_totalt,
      0
    );
    const arbeteTotalt = newMoment.reduce((s, m) => s + m.arbets_totalt, 0);
    const summaExklMoms = materialTotalt + arbeteTotalt;
    const moms = summaExklMoms * 0.25;
    const summaInklMoms = summaExklMoms + moms;
    const rotAvdrag = quote.rot_enabled
      ? Math.min((arbeteTotalt + arbeteTotalt * 0.25) * 0.3, 50000)
      : 0;
    const attBetala = summaInklMoms - rotAvdrag;

    const updatedQuote: Quote = {
      ...quote,
      quote_data: {
        ...data,
        arbetsmoment: newMoment,
        sammanfattning: {
          material_totalt: materialTotalt,
          arbete_totalt: arbeteTotalt,
          summa_exkl_moms: summaExklMoms,
          moms,
          summa_inkl_moms: summaInklMoms,
          rot_avdrag: rotAvdrag,
          att_betala: attBetala,
        },
      },
      total_excl_moms: summaExklMoms,
      total_incl_moms: summaInklMoms,
      rot_deduction: rotAvdrag,
      total_after_rot: attBetala,
    };

    saveQuote(updatedQuote);
    setQuote(updatedQuote);
    setEditingCell(null);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") saveEdit();
    if (e.key === "Escape") setEditingCell(null);
  };

  const mailtoLink = `mailto:${quote.customer_email}?subject=${encodeURIComponent(
    `Offert ${quote.quote_number} - ${quote.job_type}`
  )}&body=${encodeURIComponent(
    `Hej ${quote.customer_name},\n\nBifogat finner du vår offert ${quote.quote_number} för ${quote.job_type.toLowerCase()}.\n\nTotalt att betala: ${formatCurrency(quote.total_after_rot)}\n\nOfferten är giltig i 30 dagar.\n\nMed vänliga hälsningar,\n${quote.company_name}`
  )}`;

  const updateStatus = (status: Quote["status"]) => {
    const updated = { ...quote, status };
    saveQuote(updated);
    setQuote(updated);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <div className="flex items-center gap-3 mb-1">
            <h1 className="text-2xl font-bold text-navy">
              {quote.quote_number}
            </h1>
            <Badge variant={statusVariants[quote.status]}>
              {statusLabels[quote.status]}
            </Badge>
          </div>
          <p className="text-muted-foreground">
            Skapad {formatDate(quote.created_at)}
          </p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <select
            value={quote.status}
            onChange={(e) => updateStatus(e.target.value as Quote["status"])}
            className="border rounded-md px-3 py-2 text-sm bg-white"
          >
            <option value="draft">Utkast</option>
            <option value="sent">Skickad</option>
            <option value="accepted">Accepterad</option>
            <option value="rejected">Avvisad</option>
          </select>
          <QuotePDFDownload quote={quote} />
          {quote.customer_email && (
            <a href={mailtoLink}>
              <Button variant="outline" size="sm">
                Skicka till kund
              </Button>
            </a>
          )}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Kund
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-medium">{quote.customer_name || "—"}</p>
            <p className="text-sm text-muted-foreground">
              {quote.customer_address || "—"}
            </p>
            <p className="text-sm text-muted-foreground">
              {quote.customer_email || "—"}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Företag
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="font-medium">{quote.company_name || "—"}</p>
            <p className="text-sm text-muted-foreground">
              {quote.company_orgnr && `Org.nr: ${quote.company_orgnr}`}
            </p>
            <p className="text-sm text-muted-foreground">
              {quote.company_phone || "—"}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-navy">Jobbeskrivning</CardTitle>
        </CardHeader>
        <CardContent>
          <p>{quote.job_description}</p>
          <div className="flex gap-4 mt-3 text-sm text-muted-foreground">
            <span>{quote.job_type}</span>
            {quote.area_sqm && <span>{quote.area_sqm} kvm</span>}
            <span>{quote.region}</span>
            {quote.rot_enabled && <Badge variant="secondary">ROT-avdrag</Badge>}
          </div>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-navy">Arbetsmoment</CardTitle>
          <p className="text-sm text-muted-foreground">
            Klicka på ett belopp för att redigera
          </p>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="min-w-[200px]">Beskrivning</TableHead>
                <TableHead className="text-right">Material</TableHead>
                <TableHead className="text-right">Arbete</TableHead>
                <TableHead className="text-right">Totalt</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.arbetsmoment.map((moment, i) => (
                <TableRow key={i}>
                  <TableCell>
                    <p className="font-medium">{moment.beskrivning}</p>
                    <p className="text-xs text-muted-foreground">
                      {moment.antal} {moment.enhet} &middot;{" "}
                      {moment.arbets_timmar} tim
                    </p>
                  </TableCell>
                  <TableCell
                    className="text-right cursor-pointer hover:bg-muted/50"
                    onClick={() =>
                      startEdit(i, "material_pris", moment.material_pris)
                    }
                  >
                    {editingCell?.row === i &&
                    editingCell?.field === "material_pris" ? (
                      <Input
                        type="number"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onBlur={saveEdit}
                        onKeyDown={handleKeyDown}
                        className="w-24 text-right ml-auto"
                        autoFocus
                      />
                    ) : (
                      formatCurrency(moment.material_totalt)
                    )}
                  </TableCell>
                  <TableCell
                    className="text-right cursor-pointer hover:bg-muted/50"
                    onClick={() =>
                      startEdit(
                        i,
                        "arbets_pris_per_timme",
                        moment.arbets_pris_per_timme
                      )
                    }
                  >
                    {editingCell?.row === i &&
                    editingCell?.field === "arbets_pris_per_timme" ? (
                      <Input
                        type="number"
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        onBlur={saveEdit}
                        onKeyDown={handleKeyDown}
                        className="w-24 text-right ml-auto"
                        autoFocus
                      />
                    ) : (
                      formatCurrency(moment.arbets_totalt)
                    )}
                  </TableCell>
                  <TableCell className="text-right font-medium">
                    {formatCurrency(moment.totalt)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-navy">Sammanfattning</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex justify-between">
              <span>Material</span>
              <span>{formatCurrency(data.sammanfattning.material_totalt)}</span>
            </div>
            <div className="flex justify-between">
              <span>Arbete</span>
              <span>{formatCurrency(data.sammanfattning.arbete_totalt)}</span>
            </div>
            <Separator />
            <div className="flex justify-between">
              <span>Summa exkl. moms</span>
              <span>
                {formatCurrency(data.sammanfattning.summa_exkl_moms)}
              </span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Moms (25%)</span>
              <span>{formatCurrency(data.sammanfattning.moms)}</span>
            </div>
            <div className="flex justify-between font-medium">
              <span>Summa inkl. moms</span>
              <span>
                {formatCurrency(data.sammanfattning.summa_inkl_moms)}
              </span>
            </div>
            {quote.rot_enabled && data.sammanfattning.rot_avdrag > 0 && (
              <>
                <Separator />
                <div className="flex justify-between text-green-700">
                  <span>ROT-avdrag (30% av arbetskostnad inkl. moms)</span>
                  <span>
                    −{formatCurrency(data.sammanfattning.rot_avdrag)}
                  </span>
                </div>
              </>
            )}
            <Separator />
            <div className="flex justify-between text-lg font-bold text-navy">
              <span>Att betala</span>
              <span>{formatCurrency(data.sammanfattning.att_betala)}</span>
            </div>
          </div>

          {data.beraknad_tid && (
            <p className="text-sm text-muted-foreground mt-4">
              Beräknad tid: {data.beraknad_tid}
            </p>
          )}
        </CardContent>
      </Card>

      {data.noteringar && data.noteringar.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-navy">Noteringar</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="list-disc list-inside space-y-1 text-sm text-muted-foreground">
              {data.noteringar.map((note, i) => (
                <li key={i}>{note}</li>
              ))}
            </ul>
            <p className="text-sm text-muted-foreground mt-4">
              Giltighetstid: 30 dagar från offertdatum.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
