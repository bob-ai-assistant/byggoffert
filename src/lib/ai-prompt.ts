import { QuoteFormData } from "./types";

export function buildPrompt(formData: QuoteFormData): string {
  const area = formData.area_sqm ? `${formData.area_sqm} kvm` : "ej angivet";

  return `Du är en erfaren svensk byggkalkylator. Skapa en detaljerad offert baserat på följande jobbinformation.

JOBBINFORMATION:
- Beskrivning: ${formData.job_description}
- Typ av arbete: ${formData.job_type}
- Yta: ${area}
- Region: ${formData.region}
- ROT-avdrag: ${formData.rot_enabled ? "Ja" : "Nej"}

INSTRUKTIONER:
1. Bryt ner arbetet i specifika arbetsmoment (minst 3-8 poster beroende på jobbets storlek)
2. För varje moment, ange:
   - Beskrivning av momentet
   - Enhet (st, kvm, lm, tim, etc.)
   - Antal enheter
   - Materialpris per enhet (realistiska svenska priser, tänk Byggmax/Bauhaus-nivå)
   - Totalt materialpris
   - Uppskattat antal arbetstimmar
   - Timpris (använd svenska priser baserat på yrkesgrupp):
     * Snickare/byggnadsarbetare: 480-550 kr/tim
     * Elektriker: 550-650 kr/tim
     * VVS-montör: 520-620 kr/tim
     * Målare: 450-520 kr/tim
     * Plattsättare: 480-560 kr/tim
     * Golvläggare: 460-540 kr/tim
     * Generellt: 480-580 kr/tim
   - Totalt arbetskostnad
   - Totalt per moment (material + arbete)
3. Beräkna sammanfattning:
   - Summa material
   - Summa arbete (exkl. moms)
   - Summa exkl. moms
   - Moms (25%)
   - Summa inkl. moms
   - ROT-avdrag: ${formData.rot_enabled ? "30% av arbetskostnad inkl. moms (max 50 000 kr per person och år)" : "Ej tillämpligt (satt till 0)"}
   - Att betala (summa inkl. moms minus ROT-avdrag)
4. Ange beräknad tid för hela projektet
5. Lägg till 2-4 relevanta noteringar (t.ex. om materialet, garantier, vad som ingår/inte ingår)

Anpassa priserna efter regionen ${formData.region} (Stockholm/Göteborg/Malmö har ca 10-15% högre priser än övriga Sverige).

VIKTIGT: Svara ENBART med ett JSON-objekt i exakt detta format, utan markdown eller annan text:

{
  "arbetsmoment": [
    {
      "beskrivning": "Rivning av befintligt material",
      "enhet": "kvm",
      "antal": 8,
      "material_pris": 0,
      "material_totalt": 0,
      "arbets_timmar": 8,
      "arbets_pris_per_timme": 480,
      "arbets_totalt": 3840,
      "totalt": 3840
    }
  ],
  "sammanfattning": {
    "material_totalt": 25000,
    "arbete_totalt": 45000,
    "summa_exkl_moms": 70000,
    "moms": 17500,
    "summa_inkl_moms": 87500,
    "rot_avdrag": 16875,
    "att_betala": 70625
  },
  "beraknad_tid": "2-3 veckor",
  "noteringar": [
    "Priserna inkluderar material av standardkvalitet",
    "Garantitid: 5 år på utfört arbete"
  ]
}`;
}
