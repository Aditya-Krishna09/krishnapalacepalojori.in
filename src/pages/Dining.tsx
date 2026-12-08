import { Utensils, ChefHat, Sparkles, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import banquetHallImage from "@/assets/banquet-hall.jpg";
import { createWhatsAppUrl, getDiningInquiryMessage } from "@/lib/whatsapp";

const Dining = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative mt-16 flex h-[50vh] items-center justify-center overflow-hidden bg-primary md:mt-20 md:h-[60vh]">
        <img src={banquetHallImage} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/80" />
        <div className="relative z-10 container mx-auto px-5 text-center animate-fade-in-up">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl font-bold text-primary-foreground mb-3 md:mb-4">Dining Experience</h1>
          <p className="text-base md:text-xl text-gold-light">Fresh, Hygienic & Delicious Cuisine</p>
        </div>
      </section>

      {/* Dining and catering information */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-5">
          <div className="mx-auto mb-10 max-w-4xl text-center md:mb-16">
            <h2 className="mb-4 font-serif text-2xl font-bold md:mb-6 md:text-5xl">Good Food, Shared Moments</h2>
            <p className="text-sm leading-relaxed text-muted-foreground md:text-lg">
              Krishna Palace offers dining and catering for hotel guests and events. Contact our team to confirm current service availability, menu options, and requirements for your occasion.
            </p>
          </div>

          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <img src={banquetHallImage} alt="Banquet hall prepared for a dining event" className="h-64 w-full rounded-xl object-cover shadow-xl md:h-96" />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                { Icon: ChefHat, title: "Prepared with care", desc: "Ask our team about current dishes and service options." },
                { Icon: Sparkles, title: "Freshly served", desc: "We can discuss your food preferences and event needs." },
                { Icon: Utensils, title: "Event catering", desc: "Catering options can be arranged for celebrations." },
                { Icon: Clock, title: "Plan ahead", desc: "Confirm menu, timing, and availability with the hotel." },
              ].map(({ Icon, title, desc }) => (
                <Card key={title} className="text-center hover-lift">
                  <CardContent className="p-5 md:p-7">
                    <Icon className="mx-auto mb-3 h-9 w-9 text-gold" />
                    <h3 className="mb-2 font-serif text-lg font-semibold">{title}</h3>
                    <p className="text-sm text-muted-foreground">{desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="mt-10 rounded-lg bg-accent p-6 text-center text-accent-foreground md:mt-16 md:p-12">
            <h3 className="mb-3 font-serif text-xl font-bold md:text-2xl">Planning a meal or celebration?</h3>
            <p className="mb-6 text-sm text-muted-foreground md:text-base">Contact us to discuss dining and catering options.</p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <a href={createWhatsAppUrl(getDiningInquiryMessage())} target="_blank" rel="noopener noreferrer">
                <Button variant="gold" size="lg" className="w-full px-6 sm:w-auto">Make an Inquiry</Button>
              </a>
              <a href="tel:+919939140758">
                <Button variant="outline" size="lg" className="w-full px-6 text-white sm:w-auto">Call +91 9939140758</Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-14 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-5 text-center">
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4 md:mb-6">Experience Our Hospitality</h2>
          <p className="text-base md:text-xl text-gold-light mb-6 md:mb-8 max-w-2xl mx-auto">
            From room service to grand event catering, we serve with care.
          </p>
          <a href="tel:+919939140758">
            <Button variant="gold" size="lg" className="px-8">Call +91 9939140758</Button>
          </a>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Dining;
