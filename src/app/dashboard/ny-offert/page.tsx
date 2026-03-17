"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { v4 as uuidv4 } from "uuid";
import { QuoteFormData, JOB_TYPES, REGIONS } from "@/lib/types";
import { saveQuote } from "@/lib/store";
import { getNextQuoteNumber } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const initialFormData: QuoteFormData = {
  job_description: "",
  job_type: "",
  area_sqm: "",
  region: "",
  rot_enabled: true,
  customer_name: "",
  customer_email: "",
  customer_address: "",
  customer_personnummer: "",
  company_name: "",
  company_orgnr: "",
  company_address: "",
  company_phone: "",
  company_email: "",
};

export default function NewQuotePage() {
  const router = useRouter();
  const [formData, setFormData] = useState<QuoteFormData>(initialFormData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const updateField = (field: keyof QuoteFormData, value: string | boolean | null) => {
    if (value === null) return;
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.job_description || !formData.job_type || !formData.region) {
      setError("Fyll i jobbeskrivning, typ av arbete och region.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/generate-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Kunde inte generera offert");
      }

      const quoteData = await res.json();
      const id = uuidv4();
      const quoteNumber = getNextQuoteNumber();

      const quote = {
        id,
        user_id: "",
        created_at: new Date().toISOString(),
        status: "draft" as const,
        quote_number: quoteNumber,
        customer_name: formData.customer_name,
        customer_email: formData.customer_email,
        customer_address: formData.customer_address,
        customer_personnummer: formData.customer_personnummer,
        company_name: formData.company_name,
        company_orgnr: formData.company_orgnr,
        company_address: formData.company_address,
        company_phone: formData.company_phone,
        company_email: formData.company_email,
        job_description: formData.job_description,
        job_type: formData.job_type,
        area_sqm: formData.area_sqm ? parseFloat(formData.area_sqm) : null,
        region: formData.region,
        rot_enabled: formData.rot_enabled,
        quote_data: quoteData,
        total_excl_moms: quoteData.sammanfattning.summa_exkl_moms,
        total_incl_moms: quoteData.sammanfattning.summa_inkl_moms,
        rot_deduction: quoteData.sammanfattning.rot_avdrag,
        total_after_rot: quoteData.sammanfattning.att_betala,
      };

      saveQuote(quote);
      router.push(`/dashboard/offert/${id}`);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Ett oväntat fel uppstod"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-navy">Skapa ny offert</h1>
        <p className="text-muted-foreground">
          Beskriv jobbet så genererar AI:n en komplett offert åt dig
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Jobbdetaljer</CardTitle>
            <CardDescription>
              Beskriv arbetet som ska utföras
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="job_description">
                Jobbeskrivning *
              </Label>
              <Textarea
                id="job_description"
                placeholder="Beskriv jobbet med egna ord, t.ex. 'Totalrenovering av badrum 8 kvm. Riva befintligt kakel, nya vattenledningar, nytt kakel och klinker, ny duschvägg och handfat.'"
                value={formData.job_description}
                onChange={(e) =>
                  updateField("job_description", e.target.value)
                }
                rows={4}
                className="mt-1"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label>Typ av arbete *</Label>
                <Select
                  value={formData.job_type}
                  onValueChange={(v) => updateField("job_type", v)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Välj typ" />
                  </SelectTrigger>
                  <SelectContent>
                    {JOB_TYPES.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Region *</Label>
                <Select
                  value={formData.region}
                  onValueChange={(v) => updateField("region", v)}
                >
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Välj region" />
                  </SelectTrigger>
                  <SelectContent>
                    {REGIONS.map((region) => (
                      <SelectItem key={region} value={region}>
                        {region}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="area_sqm">Yta i kvm (valfritt)</Label>
                <Input
                  id="area_sqm"
                  type="number"
                  placeholder="t.ex. 12"
                  value={formData.area_sqm}
                  onChange={(e) => updateField("area_sqm", e.target.value)}
                  className="mt-1"
                />
              </div>
              <div className="flex items-end gap-3 pb-1">
                <div className="flex items-center gap-3">
                  <Switch
                    id="rot_enabled"
                    checked={formData.rot_enabled}
                    onCheckedChange={(v) => updateField("rot_enabled", v)}
                  />
                  <Label htmlFor="rot_enabled" className="cursor-pointer">
                    ROT-avdrag (30% av arbetskostnad)
                  </Label>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Kunduppgifter</CardTitle>
            <CardDescription>
              Information om din kund (visas på offerten)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="customer_name">Namn</Label>
                <Input
                  id="customer_name"
                  placeholder="Anna Andersson"
                  value={formData.customer_name}
                  onChange={(e) =>
                    updateField("customer_name", e.target.value)
                  }
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="customer_email">E-post</Label>
                <Input
                  id="customer_email"
                  type="email"
                  placeholder="anna@example.com"
                  value={formData.customer_email}
                  onChange={(e) =>
                    updateField("customer_email", e.target.value)
                  }
                  className="mt-1"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="customer_address">Adress</Label>
              <Input
                id="customer_address"
                placeholder="Storgatan 1, 111 22 Stockholm"
                value={formData.customer_address}
                onChange={(e) =>
                  updateField("customer_address", e.target.value)
                }
                className="mt-1"
              />
            </div>
            {formData.rot_enabled && (
              <div>
                <Label htmlFor="customer_personnummer">
                  Personnummer (för ROT-avdrag)
                </Label>
                <Input
                  id="customer_personnummer"
                  placeholder="YYYYMMDD-XXXX"
                  value={formData.customer_personnummer}
                  onChange={(e) =>
                    updateField("customer_personnummer", e.target.value)
                  }
                  className="mt-1"
                />
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Företagsuppgifter</CardTitle>
            <CardDescription>
              Dina företagsuppgifter (visas i offertens sidhuvud)
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="company_name">Företagsnamn</Label>
                <Input
                  id="company_name"
                  placeholder="Svenssons Bygg AB"
                  value={formData.company_name}
                  onChange={(e) =>
                    updateField("company_name", e.target.value)
                  }
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="company_orgnr">Organisationsnummer</Label>
                <Input
                  id="company_orgnr"
                  placeholder="556123-4567"
                  value={formData.company_orgnr}
                  onChange={(e) =>
                    updateField("company_orgnr", e.target.value)
                  }
                  className="mt-1"
                />
              </div>
            </div>
            <div>
              <Label htmlFor="company_address">Adress</Label>
              <Input
                id="company_address"
                placeholder="Hantverksvägen 5, 123 45 Stad"
                value={formData.company_address}
                onChange={(e) =>
                  updateField("company_address", e.target.value)
                }
                className="mt-1"
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="company_phone">Telefon</Label>
                <Input
                  id="company_phone"
                  placeholder="070-123 45 67"
                  value={formData.company_phone}
                  onChange={(e) =>
                    updateField("company_phone", e.target.value)
                  }
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="company_email">E-post</Label>
                <Input
                  id="company_email"
                  type="email"
                  placeholder="info@svenssonsbygg.se"
                  value={formData.company_email}
                  onChange={(e) =>
                    updateField("company_email", e.target.value)
                  }
                  className="mt-1"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Separator />

        {error && (
          <div className="bg-destructive/10 text-destructive px-4 py-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        <div className="flex justify-end gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={() => router.push("/dashboard")}
          >
            Avbryt
          </Button>
          <Button
            type="submit"
            disabled={loading}
            className="bg-navy hover:bg-navy-light min-w-[200px]"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="none"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                  />
                </svg>
                Genererar offert...
              </span>
            ) : (
              "Generera offert"
            )}
          </Button>
        </div>
      </form>
    </div>
  );
}
