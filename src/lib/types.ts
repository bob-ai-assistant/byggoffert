export interface QuoteLineItem {
  beskrivning: string;
  enhet: string;
  antal: number;
  material_pris: number;
  material_totalt: number;
  arbets_timmar: number;
  arbets_pris_per_timme: number;
  arbets_totalt: number;
  totalt: number;
}

export interface QuoteData {
  arbetsmoment: QuoteLineItem[];
  sammanfattning: {
    material_totalt: number;
    arbete_totalt: number;
    summa_exkl_moms: number;
    moms: number;
    summa_inkl_moms: number;
    rot_avdrag: number;
    att_betala: number;
  };
  beraknad_tid: string;
  noteringar: string[];
}

export interface Quote {
  id: string;
  user_id: string;
  created_at: string;
  status: "draft" | "sent" | "accepted" | "rejected";
  customer_name: string;
  customer_email: string;
  customer_address: string;
  customer_personnummer: string;
  company_name: string;
  company_orgnr: string;
  company_address: string;
  company_phone: string;
  company_email: string;
  job_description: string;
  job_type: string;
  area_sqm: number | null;
  region: string;
  rot_enabled: boolean;
  quote_data: QuoteData;
  total_excl_moms: number;
  total_incl_moms: number;
  rot_deduction: number;
  total_after_rot: number;
  quote_number: string;
}

export interface QuoteFormData {
  job_description: string;
  job_type: string;
  area_sqm: string;
  region: string;
  rot_enabled: boolean;
  customer_name: string;
  customer_email: string;
  customer_address: string;
  customer_personnummer: string;
  company_name: string;
  company_orgnr: string;
  company_address: string;
  company_phone: string;
  company_email: string;
}

export const JOB_TYPES = [
  "Badrumsrenovering",
  "Köksrenovering",
  "Målning",
  "Golv",
  "El",
  "VVS",
  "Tillbyggnad",
  "Övrigt",
] as const;

export const REGIONS = [
  "Stockholm",
  "Göteborg",
  "Malmö",
  "Övriga Sverige",
] as const;
