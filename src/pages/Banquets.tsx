import { Users, Sparkles, Music, Camera, Utensils, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import banquetHallImage from "@/assets/banquet-hall.jpg";
import { createWhatsAppUrl, getBanquetInquiryMessage } from "@/lib/whatsapp";
import { publicAsset } from "@/lib/utils";

const Banquets = () => {
  const features = [
    { icon: Sparkles, label: "Customizable Décor" },
    { icon: Music, label: "Sound & Lighting" },
    { icon: Camera, label: "Photo-Friendly" },
    { icon: Utensils, label: "Premium Catering" },
    { icon: Users, label: "Flexible Seating" },
    { icon: Shield, label: "Event Support" },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[50vh] md:h-[60vh] flex items-center justify-center overflow-hidden mt-16 md:mt-20">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${banquetHallImage})` }}>
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 container mx-auto px-5 text-center animate-fade-in-up">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-3 md:mb-4">Banquet Halls</h1>
          <p className="text-base md:text-xl text-gold-light">Celebrate Life's Precious Moments</p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-5">
          <div className="max-w-4xl mx-auto text-center mb-10 md:mb-16">
            <h2 className="font-serif text-2xl md:text-4xl font-bold mb-4 md:mb-6">Your Dream Event Venue</h2>
            <p className="text-sm md:text-lg text-muted-foreground leading-relaxed">
              Krishna Palace offers two stunning banquet halls for unforgettable celebrations. From grand weddings to intimate gatherings, our versatile spaces and expert team ensure flawless execution.
            </p>
          </div>

          {/* Hall Details */}
          <div className="space-y-10 md:space-y-16 mb-14 md:mb-20">
            {/* Grand Hall */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12">
              <div>
                <img src={banquetHallImage} alt="Grand Hall" className="rounded-lg shadow-2xl w-full h-[250px] md:h-[400px] object-cover" />
              </div>
              <div className="flex flex-col justify-center">
                <div className="inline-block px-3 py-1.5 bg-gold/10 text-gold font-semibold rounded-full text-xs md:text-sm mb-3 md:mb-4 w-fit">Grand Hall</div>
                <h3 className="font-serif text-2xl md:text-4xl font-bold mb-3 md:mb-4">3000 Sq.Ft. of Elegance</h3>
                <p className="text-sm md:text-lg text-muted-foreground mb-4 md:mb-6 leading-relaxed">
                  Perfect for large-scale celebrations including weddings, receptions, and major events with hundreds of guests.
                </p>
                <div className="space-y-2.5 mb-6 md:mb-8">
                  {[
                    { label: "Perfect For:", value: "Weddings, receptions, large gatherings" },
                    { label: "Features:", value: "Stage, premium lighting, sound, AC" },
                    { label: "Capacity:", value: "Up to 500+ guests" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-gold rounded-full mt-1.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-sm md:text-base">{item.label}</p>
                        <p className="text-xs md:text-sm text-muted-foreground">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Elite Hall */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12">
              <div className="order-1 lg:order-2">
                <img alt="Elite banquet hall arranged for a celebration" className="rounded-lg shadow-2xl w-full h-[250px] md:h-[400px] object-cover" src={publicAsset("images/hotel/elite-hall.jpg")} loading="lazy" decoding="async" />
              </div>
              <div className="order-2 lg:order-1 flex flex-col justify-center">
                <div className="inline-block px-3 py-1.5 bg-gold/10 text-gold font-semibold rounded-full text-xs md:text-sm mb-3 md:mb-4 w-fit">Elite Hall</div>
                <h3 className="font-serif text-2xl md:text-4xl font-bold mb-3 md:mb-4">1500 Sq.Ft. of Intimacy</h3>
                <p className="text-sm md:text-lg text-muted-foreground mb-4 md:mb-6 leading-relaxed">
                  Cozy, elegant setting for smaller functions, birthdays, anniversaries, and intimate family events.
                </p>
                <div className="space-y-2.5 mb-6 md:mb-8">
                  {[
                    { label: "Perfect For:", value: "Birthdays, anniversaries, meetings" },
                    { label: "Features:", value: "Modern décor, stage area, warm lighting" },
                    { label: "Capacity:", value: "Up to 200 guests" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-gold rounded-full mt-1.5 flex-shrink-0" />
                      <div>
                        <p className="font-semibold text-sm md:text-base">{item.label}</p>
                        <p className="text-xs md:text-sm text-muted-foreground">{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Features Grid */}
          <div className="mb-14 md:mb-20">
            <h2 className="font-serif text-2xl md:text-4xl font-bold text-center mb-8 md:mb-12">Event Services</h2>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4 md:gap-8">
              {features.map((feature, index) => (
                <div key={index} className="flex flex-col items-center text-center space-y-2 md:space-y-3 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-accent flex items-center justify-center">
                    <feature.icon className="w-6 h-6 md:w-8 md:h-8 text-gold" />
                  </div>
                  <p className="text-[10px] md:text-sm font-medium">{feature.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Why Choose Us */}
          <div className="bg-primary text-primary-foreground rounded-lg p-6 md:p-12 mb-14 md:mb-20">
            <h2 className="font-serif text-2xl md:text-4xl font-bold text-center mb-8 md:mb-12">Why Host at Krishna Palace?</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8">
              {[
                { title: "Spacious & Versatile Halls", desc: "Two beautiful halls catering to events of all sizes." },
                { title: "Dedicated Support Team", desc: "Experienced coordinators for smooth execution." },
                { title: "Premium Catering", desc: "Professional kitchen delivering fresh, delicious cuisine." },
                { title: "Complete Convenience", desc: "Ample parking, 17+ guest rooms, convenient location." },
              ].map((item, i) => (
                <Card key={i} className="bg-white/10 border-white/20">
                  <CardContent className="p-4 md:p-6">
                    <h3 className="font-serif text-base md:text-xl font-semibold mb-2 md:mb-3 text-gold-light">{item.title}</h3>
                    <p className="text-xs md:text-base text-primary-foreground/90">{item.desc}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="bg-accent rounded-lg p-6 md:p-12 text-center text-accent-foreground">
            <h2 className="font-serif text-2xl md:text-3xl font-bold mb-3 md:mb-4">Ready to Plan Your Event?</h2>
            <p className="text-sm md:text-lg text-muted-foreground mb-6 md:mb-8 max-w-2xl mx-auto">
              Let's create a memorable celebration together.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href={createWhatsAppUrl(getBanquetInquiryMessage())} target="_blank" rel="noopener noreferrer">
                <Button variant="gold" size="lg" className="w-full sm:w-auto px-8">Event Inquiry</Button>
              </a>
              <a href="tel:+919939140758">
                <Button variant="outline" size="lg" className="w-full sm:w-auto px-8 text-white hover:text-white">Call +91 9939140758</Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Banquets;
