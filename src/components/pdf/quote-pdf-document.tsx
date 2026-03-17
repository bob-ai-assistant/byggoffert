"use client";

import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";
import { Quote } from "@/lib/types";

const styles = StyleSheet.create({
  page: {
    padding: 40,
    fontSize: 10,
    fontFamily: "Helvetica",
    color: "#1e3a5f",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 30,
    borderBottomWidth: 2,
    borderBottomColor: "#1e3a5f",
    paddingBottom: 15,
  },
  companyName: {
    fontSize: 18,
    fontFamily: "Helvetica-Bold",
    color: "#1e3a5f",
    marginBottom: 4,
  },
  companyDetails: {
    fontSize: 9,
    color: "#555",
    lineHeight: 1.5,
  },
  quoteInfo: {
    textAlign: "right" as const,
  },
  quoteNumber: {
    fontSize: 14,
    fontFamily: "Helvetica-Bold",
    color: "#1e3a5f",
    marginBottom: 4,
  },
  quoteLabel: {
    fontSize: 8,
    color: "#888",
    textTransform: "uppercase" as const,
    letterSpacing: 0.5,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 12,
    fontFamily: "Helvetica-Bold",
    color: "#1e3a5f",
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#ddd",
    paddingBottom: 4,
  },
  customerRow: {
    flexDirection: "row",
    marginBottom: 2,
  },
  customerLabel: {
    width: 80,
    color: "#888",
    fontSize: 9,
  },
  customerValue: {
    flex: 1,
    fontSize: 9,
  },
  table: {
    marginTop: 5,
  },
  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#1e3a5f",
    color: "#fff",
    padding: 6,
    fontSize: 8,
    fontFamily: "Helvetica-Bold",
  },
  tableRow: {
    flexDirection: "row",
    borderBottomWidth: 0.5,
    borderBottomColor: "#ddd",
    padding: 6,
    fontSize: 9,
  },
  tableRowAlt: {
    flexDirection: "row",
    borderBottomWidth: 0.5,
    borderBottomColor: "#ddd",
    padding: 6,
    fontSize: 9,
    backgroundColor: "#f8f9fa",
  },
  colDesc: { flex: 3 },
  colMaterial: { flex: 1.5, textAlign: "right" as const },
  colLabor: { flex: 1.5, textAlign: "right" as const },
  colTotal: { flex: 1.5, textAlign: "right" as const },
  summaryContainer: {
    marginTop: 15,
    alignItems: "flex-end" as const,
  },
  summaryBox: {
    width: 250,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 3,
    fontSize: 9,
  },
  summaryRowBold: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 3,
    fontSize: 10,
    fontFamily: "Helvetica-Bold",
  },
  summaryRowGreen: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 3,
    fontSize: 9,
    color: "#16a34a",
  },
  summaryTotal: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 6,
    fontSize: 13,
    fontFamily: "Helvetica-Bold",
    borderTopWidth: 2,
    borderTopColor: "#1e3a5f",
    marginTop: 4,
    color: "#1e3a5f",
  },
  divider: {
    borderBottomWidth: 0.5,
    borderBottomColor: "#ddd",
    marginVertical: 3,
  },
  notes: {
    marginTop: 20,
    padding: 12,
    backgroundColor: "#f8f9fa",
    borderRadius: 4,
  },
  noteItem: {
    fontSize: 8,
    color: "#555",
    marginBottom: 3,
    lineHeight: 1.4,
  },
  footer: {
    position: "absolute" as const,
    bottom: 30,
    left: 40,
    right: 40,
    borderTopWidth: 1,
    borderTopColor: "#ddd",
    paddingTop: 10,
    fontSize: 8,
    color: "#888",
    textAlign: "center" as const,
  },
  jobDescription: {
    fontSize: 9,
    color: "#333",
    lineHeight: 1.5,
    marginBottom: 5,
  },
  badge: {
    fontSize: 8,
    color: "#888",
    marginTop: 3,
  },
});

function fmtSEK(n: number): string {
  return new Intl.NumberFormat("sv-SE", {
    style: "currency",
    currency: "SEK",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n);
}

function fmtDate(d: string | Date): string {
  return new Intl.DateTimeFormat("sv-SE").format(new Date(d));
}

export function QuotePDFDocument({ quote }: { quote: Quote }) {
  const data = quote.quote_data;
  const validUntil = new Date(quote.created_at);
  validUntil.setDate(validUntil.getDate() + 30);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.companyName}>
              {quote.company_name || "Företagsnamn"}
            </Text>
            <Text style={styles.companyDetails}>
              {quote.company_orgnr && `Org.nr: ${quote.company_orgnr}\n`}
              {quote.company_address && `${quote.company_address}\n`}
              {quote.company_phone && `Tel: ${quote.company_phone}\n`}
              {quote.company_email && quote.company_email}
            </Text>
          </View>
          <View style={styles.quoteInfo}>
            <Text style={styles.quoteLabel}>OFFERT</Text>
            <Text style={styles.quoteNumber}>{quote.quote_number}</Text>
            <Text style={styles.companyDetails}>
              Datum: {fmtDate(quote.created_at)}
            </Text>
            <Text style={styles.companyDetails}>
              Giltig t.o.m.: {fmtDate(validUntil)}
            </Text>
          </View>
        </View>

        {/* Customer */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Kund</Text>
          <View style={styles.customerRow}>
            <Text style={styles.customerLabel}>Namn:</Text>
            <Text style={styles.customerValue}>
              {quote.customer_name || "—"}
            </Text>
          </View>
          <View style={styles.customerRow}>
            <Text style={styles.customerLabel}>Adress:</Text>
            <Text style={styles.customerValue}>
              {quote.customer_address || "—"}
            </Text>
          </View>
          <View style={styles.customerRow}>
            <Text style={styles.customerLabel}>E-post:</Text>
            <Text style={styles.customerValue}>
              {quote.customer_email || "—"}
            </Text>
          </View>
          {quote.rot_enabled && quote.customer_personnummer && (
            <View style={styles.customerRow}>
              <Text style={styles.customerLabel}>Personnr:</Text>
              <Text style={styles.customerValue}>
                {quote.customer_personnummer}
              </Text>
            </View>
          )}
        </View>

        {/* Job description */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Uppdragsbeskrivning</Text>
          <Text style={styles.jobDescription}>{quote.job_description}</Text>
          <Text style={styles.badge}>
            {quote.job_type}
            {quote.area_sqm ? ` • ${quote.area_sqm} kvm` : ""}
            {` • ${quote.region}`}
          </Text>
        </View>

        {/* Table */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Specifikation</Text>
          <View style={styles.table}>
            <View style={styles.tableHeader}>
              <Text style={styles.colDesc}>Arbetsmoment</Text>
              <Text style={styles.colMaterial}>Material</Text>
              <Text style={styles.colLabor}>Arbete</Text>
              <Text style={styles.colTotal}>Totalt</Text>
            </View>
            {data.arbetsmoment.map((moment, i) => (
              <View
                key={i}
                style={i % 2 === 0 ? styles.tableRow : styles.tableRowAlt}
              >
                <View style={styles.colDesc}>
                  <Text>{moment.beskrivning}</Text>
                  <Text style={{ fontSize: 7, color: "#888", marginTop: 1 }}>
                    {moment.antal} {moment.enhet} • {moment.arbets_timmar} tim
                  </Text>
                </View>
                <Text style={styles.colMaterial}>
                  {fmtSEK(moment.material_totalt)}
                </Text>
                <Text style={styles.colLabor}>
                  {fmtSEK(moment.arbets_totalt)}
                </Text>
                <Text
                  style={[
                    styles.colTotal,
                    { fontFamily: "Helvetica-Bold" },
                  ]}
                >
                  {fmtSEK(moment.totalt)}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Summary */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryBox}>
            <View style={styles.summaryRow}>
              <Text>Material totalt</Text>
              <Text>{fmtSEK(data.sammanfattning.material_totalt)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text>Arbete totalt</Text>
              <Text>{fmtSEK(data.sammanfattning.arbete_totalt)}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.summaryRowBold}>
              <Text>Summa exkl. moms</Text>
              <Text>{fmtSEK(data.sammanfattning.summa_exkl_moms)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text>Moms (25%)</Text>
              <Text>{fmtSEK(data.sammanfattning.moms)}</Text>
            </View>
            <View style={styles.summaryRowBold}>
              <Text>Summa inkl. moms</Text>
              <Text>{fmtSEK(data.sammanfattning.summa_inkl_moms)}</Text>
            </View>
            {quote.rot_enabled && data.sammanfattning.rot_avdrag > 0 && (
              <>
                <View style={styles.divider} />
                <View style={styles.summaryRowGreen}>
                  <Text>ROT-avdrag (30%)</Text>
                  <Text>−{fmtSEK(data.sammanfattning.rot_avdrag)}</Text>
                </View>
              </>
            )}
            <View style={styles.summaryTotal}>
              <Text>ATT BETALA</Text>
              <Text>{fmtSEK(data.sammanfattning.att_betala)}</Text>
            </View>
          </View>
        </View>

        {/* Notes */}
        {data.noteringar && data.noteringar.length > 0 && (
          <View style={styles.notes}>
            <Text
              style={{
                fontSize: 9,
                fontFamily: "Helvetica-Bold",
                marginBottom: 4,
              }}
            >
              Noteringar
            </Text>
            {data.noteringar.map((note, i) => (
              <Text key={i} style={styles.noteItem}>
                • {note}
              </Text>
            ))}
          </View>
        )}

        {/* Footer */}
        <View style={styles.footer}>
          <Text>
            Offert {quote.quote_number} • Giltig i 30 dagar från offertdatum
            • Betalningsvillkor: 30 dagar netto
          </Text>
          <Text style={{ marginTop: 2 }}>
            {quote.company_name}
            {quote.company_orgnr ? ` • Org.nr: ${quote.company_orgnr}` : ""}
          </Text>
        </View>
      </Page>
    </Document>
  );
}
