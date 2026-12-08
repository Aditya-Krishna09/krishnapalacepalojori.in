import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

type LegalPageProps = {
  type: "privacy" | "terms";
};

const pageContent = {
  privacy: {
    title: "Privacy",
    intro: "How information is handled when you use the Krishna Palace website.",
    sections: [
      {
        heading: "Inquiries",
        body: "The inquiry form opens WhatsApp with the details you entered in a pre-filled message. This website does not submit or store that form information. You choose whether to send it in WhatsApp, where WhatsApp's own privacy terms apply.",
      },
      {
        heading: "Third-party services",
        body: "This website links to or embeds services such as Google Maps, Instagram, and WhatsApp. When you use those services, their own privacy policies and terms apply.",
      },
      {
        heading: "Contact",
        body: "For questions about an inquiry or your stay, contact Krishna Palace directly by phone or email using the details on our Contact page.",
      },
    ],
  },
  terms: {
    title: "Terms of Use",
    intro: "Please review these notes before relying on information shown on this website.",
    sections: [
      {
        heading: "Website information",
        body: "Room details, rates, event spaces, images, and service descriptions are provided as general information and may change. Please confirm current prices, availability, inclusions, and arrangements directly with Krishna Palace before making plans.",
      },
      {
        heading: "Bookings",
        body: "A booking inquiry sent through WhatsApp does not itself confirm a reservation. A booking is confirmed only after Krishna Palace confirms availability and the reservation directly.",
      },
      {
        heading: "External services",
        body: "Links and embedded maps are provided for convenience. Krishna Palace does not control third-party websites or their content, terms, or availability.",
      },
    ],
  },
} satisfies Record<LegalPageProps["type"], { title: string; intro: string; sections: { heading: string; body: string }[] }>;

const LegalPage = ({ type }: LegalPageProps) => {
  const content = pageContent[type];

  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="container mx-auto max-w-4xl px-5 pb-20 pt-32 md:pt-40">
        <p className="mb-3 text-xs uppercase tracking-[0.25em] text-gold">Krishna Palace</p>
        <h1 className="mb-4 font-serif text-4xl font-bold md:text-6xl">{content.title}</h1>
        <p className="mb-10 max-w-2xl text-muted-foreground md:text-lg">{content.intro}</p>
        <div className="space-y-8">
          {content.sections.map((section) => (
            <section key={section.heading}>
              <h2 className="mb-2 font-serif text-xl font-semibold md:text-2xl">{section.heading}</h2>
              <p className="leading-relaxed text-muted-foreground">{section.body}</p>
            </section>
          ))}
        </div>
        <Link to="/contact" className="mt-10 inline-block">
          <Button variant="gold">Contact Us</Button>
        </Link>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default LegalPage;
