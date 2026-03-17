import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

function Header() {
  return (
    <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-navy rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">BO</span>
          </div>
          <span className="font-bold text-xl text-navy">ByggOffert</span>
        </Link>
        <nav className="flex items-center gap-4">
          <Link
            href="#priser"
            className="text-sm text-muted-foreground hover:text-foreground hidden sm:block"
          >
            Priser
          </Link>
          <Link href="/dashboard">
            <Button variant="outline" size="sm">
              Logga in
            </Button>
          </Link>
          <Link href="/dashboard/ny-offert">
            <Button size="sm" className="bg-navy hover:bg-navy-light">
              Testa gratis
            </Button>
          </Link>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="py-20 md:py-32">
      <div className="container mx-auto px-4 text-center max-w-3xl">
        <Badge variant="secondary" className="mb-6">
          Ny: Stöd för ROT &amp; RUT-avdrag
        </Badge>
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-navy mb-6">
          Beskriv jobbet.{" "}
          <span className="text-orange">Få en proffsig offert på sekunder.</span>
        </h1>
        <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
          AI-driven offertgenerator för svenska hantverkare. Spara timmar varje
          vecka.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/dashboard/ny-offert">
            <Button size="lg" className="bg-navy hover:bg-navy-light text-lg px-8">
              Testa gratis
            </Button>
          </Link>
          <Link href="#hur-det-fungerar">
            <Button size="lg" variant="outline" className="text-lg px-8">
              Se hur det fungerar
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    {
      title: "AI-genererade offerter",
      description:
        "Beskriv jobbet med egna ord och få en komplett offert med materiallistor, arbetstimmar och priser på sekunder.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 0 0-2.456 2.456ZM16.894 20.567 16.5 21.75l-.394-1.183a2.25 2.25 0 0 0-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 0 0 1.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 0 0 1.423 1.423l1.183.394-1.183.394a2.25 2.25 0 0 0-1.423 1.423Z" />
        </svg>
      ),
    },
    {
      title: "ROT/RUT automatiskt",
      description:
        "ROT-avdrag (30%) och RUT-avdrag (50%) beräknas automatiskt. Korrekt redovisning enligt Skatteverkets regler.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" />
        </svg>
      ),
    },
    {
      title: "Professionella PDF:er",
      description:
        "Ladda ner snygga, professionella offerter som PDF. Redo att skicka till kunden direkt.",
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="hur-det-fungerar" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-navy mb-4">
          Allt du behöver för professionella offerter
        </h2>
        <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">
          Sluta slösa tid på att räkna och formatera. Låt AI göra jobbet.
        </p>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {features.map((feature) => (
            <Card key={feature.title} className="border-0 shadow-md">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-orange/10 flex items-center justify-center text-orange mb-2">
                  {feature.icon}
                </div>
                <CardTitle className="text-navy">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { step: "1", title: "Beskriv jobbet", description: "Skriv en kort beskrivning av arbetet som ska utföras." },
    { step: "2", title: "AI genererar offerten", description: "Vår AI analyserar jobbet och skapar en komplett offert med priser." },
    { step: "3", title: "Skicka till kunden", description: "Ladda ner PDF:en och skicka till din kund. Klart!" },
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-navy mb-12">
          Så enkelt är det
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {steps.map((s) => (
            <div key={s.step} className="text-center">
              <div className="w-14 h-14 rounded-full bg-navy text-white flex items-center justify-center text-xl font-bold mx-auto mb-4">
                {s.step}
              </div>
              <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
              <p className="text-muted-foreground">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const plans = [
    {
      name: "Gratis",
      price: "0",
      period: "kr/mån",
      description: "Perfekt för att testa",
      features: ["3 offerter per månad", "PDF-export", "ROT/RUT-beräkning"],
      cta: "Kom igång gratis",
      highlighted: false,
    },
    {
      name: "Pro",
      price: "299",
      period: "kr/mån",
      description: "För den aktiva hantverkaren",
      features: [
        "Obegränsade offerter",
        "PDF-export",
        "ROT/RUT-beräkning",
        "Spara företagsuppgifter",
        "Offerthistorik",
      ],
      cta: "Starta Pro",
      highlighted: true,
    },
    {
      name: "Team",
      price: "599",
      period: "kr/mån",
      description: "För företag med flera anställda",
      features: [
        "Allt i Pro",
        "Upp till 5 användare",
        "Delad offerthistorik",
        "Anpassade mallar",
        "Prioriterad support",
      ],
      cta: "Starta Team",
      highlighted: false,
    },
  ];

  return (
    <section id="priser" className="py-20 bg-secondary/50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-navy mb-4">
          Enkel och transparent prissättning
        </h2>
        <p className="text-center text-muted-foreground mb-12">
          Ingen bindningstid. Avsluta när du vill.
        </p>
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              className={`relative ${
                plan.highlighted
                  ? "border-orange shadow-lg scale-105"
                  : "border shadow-sm"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <Badge className="bg-orange text-white hover:bg-orange">
                    Populärast
                  </Badge>
                </div>
              )}
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-navy">{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div className="pt-4">
                  <span className="text-4xl font-bold text-navy">
                    {plan.price}
                  </span>
                  <span className="text-muted-foreground ml-1">
                    {plan.period}
                  </span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm">
                      <svg className="w-4 h-4 text-green-600 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/dashboard/ny-offert" className="block">
                  <Button
                    className={`w-full ${
                      plan.highlighted
                        ? "bg-orange hover:bg-orange-light text-white"
                        : ""
                    }`}
                    variant={plan.highlighted ? "default" : "outline"}
                  >
                    {plan.cta}
                  </Button>
                </Link>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-navy rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">BO</span>
            </div>
            <span className="font-bold text-navy">ByggOffert</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} ByggOffert. Alla rättigheter förbehållna.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <HowItWorks />
      <Pricing />
      <Footer />
    </div>
  );
}
