import { Bed, Wifi, Wind, Coffee, Tv, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { createWhatsAppUrl, getStayInquiryMessage } from "@/lib/whatsapp";
import { publicAsset } from "@/lib/utils";

const roomImage = publicAsset("images/rooms/royal-suite.jpg");

const ALL_ROOMS = [
  {
    title: "Deluxe King Room AC",
    description: "Our Mid-Premium Comfort Category room featuring clean modern interiors and all essential comfort amenities.",
    image: publicAsset("images/rooms/royal-suite.jpg"),
    features: [
      "180 sq ft | 1 King Size Bed",
      "Up to 2 Adults, 1 Child",
      "Air Conditioning & Free Wi-Fi",
      "LED TV & Attached Bathroom with Hot/Cold Water"
    ],
    price: "₹1,300/night",
  },
  {
    title: "Deluxe King Room Non AC",
    description: "Budget-Friendly Category offering excellent ventilation and spacious comfort.",
    image: publicAsset("images/rooms/deluxe-room.jpg"),
    features: [
      "180 sq ft | 1 King Size Bed",
      "Up to 2 Adults, 1 Child",
      "Good Ventilation & Free Wi-Fi",
      "LED TV & Attached Bathroom with Hot/Cold Water"
    ],
    price: "₹1,000/night",
  },
  {
    title: "Family Room",
    description: "Family Comfort Category with spacious interiors ideally suited for larger groups and families.",
    image: publicAsset("images/rooms/twin-room.png"),
    features: [
      "Spacious | 2 Double Beds",
      "Up to 4 Adults, 1-2 Children",
      "Air Conditioning & Free Wi-Fi",
      "LED TV & Attached Bathroom"
    ],
    price: "₹1,800/night",
  },
  {
    title: "Standard Single Room",
    description: "Budget Solo Category providing a cozy, comfortable space with basic amenities for short stays.",
    image: publicAsset("images/rooms/standard-room.jpg"),
    features: [
      "100 sq ft | 1 Single Bed",
      "1 Adult Occupancy",
      "Clean Interiors & Free Wi-Fi",
      "LED TV & Attached Bathroom"
    ],
    price: "₹500/night",
  }
];

const Rooms = () => {
  const amenities = [
    { icon: Bed, label: "Premium Bedding" },
    { icon: Wifi, label: "High-Speed Wi-Fi" },
    { icon: Wind, label: "AC & Ceiling Fan" },
    { icon: Coffee, label: "Room Service" },
    { icon: Tv, label: "LED TV" },
    { icon: Shield, label: "24/7 Security" },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[50vh] md:h-[60vh] flex items-center justify-center overflow-hidden mt-16 md:mt-20">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${roomImage})` }}>
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative z-10 container mx-auto px-5 text-center animate-fade-in-up">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-3 md:mb-4">
            Rooms & Accommodations
          </h1>
          <p className="text-base md:text-xl text-gold-light">Comfort, Elegance & Modern Amenities</p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-5">
          <div className="max-w-4xl mx-auto text-center mb-10 md:mb-16">
            <h2 className="font-serif text-2xl md:text-4xl font-bold mb-4 md:mb-6">Your Home Away from Home</h2>
            <p className="text-sm md:text-lg text-muted-foreground leading-relaxed">
              Krishna Palace offers 17+ beautifully designed rooms that combine comfort with sophistication. Each room is thoughtfully furnished with premium bedding, modern amenities, and elegant décor.
            </p>
          </div>

          {/* Room Types */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-12 mb-14 md:mb-20">
            {ALL_ROOMS.map((room, index) => (
              <Card key={index} className="overflow-hidden hover-lift hover-glow flex flex-col">
                <img alt={room.title} className="w-full h-48 md:h-64 object-cover" src={room.image} loading="lazy" decoding="async" />
                <CardContent className="p-5 md:p-8 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-3 md:mb-4">
                    <h3 className="font-serif text-xl md:text-2xl font-semibold pr-4">{room.title}</h3>
                    <div className="font-sans text-lg font-bold text-gold whitespace-nowrap">{room.price}</div>
                  </div>
                  <p className="text-sm md:text-base text-muted-foreground mb-4 md:mb-6 flex-grow">
                    {room.description}
                  </p>
                  <ul className="space-y-2 mb-5 md:mb-6">
                    {room.features.map((item, i) => (
                      <li key={i} className="flex items-center space-x-2">
                        <div className="w-1.5 h-1.5 bg-gold rounded-full flex-shrink-0" />
                        <span className="text-xs md:text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <a href={createWhatsAppUrl(getStayInquiryMessage(room.title))} target="_blank" rel="noopener noreferrer">
                    <Button variant="gold" className="w-full">Book Now</Button>
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Guest Notes / Policies */}
          <div className="mb-14 md:mb-20 max-w-3xl mx-auto bg-[#1A1A1A] border border-gold/20 rounded-xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
            {/* Decorative corner elements */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t border-l border-gold/40 rounded-tl-xl opacity-50"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b border-r border-gold/40 rounded-br-xl opacity-50"></div>

            <h3 className="font-serif text-xl md:text-2xl font-bold text-gold mb-4 md:mb-6 uppercase tracking-widest flex items-center gap-3">
              <span className="h-px bg-gold/30 flex-grow"></span>
              Guest Notes
              <span className="h-px bg-gold/30 flex-grow"></span>
            </h3>

            <ul className="space-y-4 text-sm md:text-base text-gray-300 font-sans">
              <li className="flex items-start gap-4">
                <span className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0 shadow-[0_0_8px_rgba(198,167,94,0.6)]"></span>
                <p>Rates are exclusive of GST.</p>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0 shadow-[0_0_8px_rgba(198,167,94,0.6)]"></span>
                <p>We accept major credit cards and digital payments.</p>
              </li>
              <li className="flex items-start gap-4">
                <span className="w-2 h-2 rounded-full bg-gold mt-2 flex-shrink-0 shadow-[0_0_8px_rgba(198,167,94,0.6)]"></span>
                <p>24-Hour Front Desk Service available for your convenience.</p>
              </li>
            </ul>
          </div>

          {/* Amenities Grid */}
          <div className="mb-14 md:mb-20">
            <h2 className="font-serif text-2xl md:text-4xl font-bold text-center mb-8 md:mb-12">Room Amenities</h2>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4 md:gap-8">
              {amenities.map((amenity, index) => (
                <div key={index} className="flex flex-col items-center text-center space-y-2 md:space-y-3 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-accent flex items-center justify-center">
                    <amenity.icon className="w-6 h-6 md:w-8 md:h-8 text-gold" />
                  </div>
                  <p className="text-xs md:text-sm font-medium">{amenity.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Features Section */}
          <div className="bg-accent rounded-lg p-6 md:p-12 text-accent-foreground">
            <h2 className="font-serif text-2xl md:text-3xl font-bold text-center mb-6 md:mb-8">What Makes Our Rooms Special</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
              {[
                { title: "Comfort First", desc: "High-quality mattresses, soft linens, and multiple pillow options for restful sleep." },
                { title: "Modern Convenience", desc: "High-speed Wi-Fi, climate control, and 24/7 room service." },
                { title: "Clean & Hygienic", desc: "Highest standards of cleanliness with daily service and premium toiletries." },
                { title: "Peaceful Location", desc: "Serene Palojori setting with easy access to Deoghar's spiritual sites." },
              ].map((f, i) => (
                <div key={i}>
                  <h3 className="font-serif text-lg md:text-xl font-semibold mb-2 md:mb-3">{f.title}</h3>
                  <p className="text-sm md:text-base text-muted-foreground">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-14 md:py-20 bg-primary text-primary-foreground">
        <div className="container mx-auto px-5 text-center">
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4 md:mb-6">Book Your Comfortable Stay</h2>
          <p className="text-base md:text-xl text-gold-light mb-6 md:mb-8 max-w-2xl mx-auto">
            Reserve your room today at Krishna Palace.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={createWhatsAppUrl(getStayInquiryMessage())} target="_blank" rel="noopener noreferrer">
              <Button variant="gold" size="lg" className="w-full sm:w-auto px-8">Book via WhatsApp</Button>
            </a>
            <a href={createWhatsAppUrl(getStayInquiryMessage())} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="lg" className="w-full sm:w-auto bg-white/10 border-white text-white hover:bg-white hover:text-primary px-8">
                Ask About Availability
              </Button>
            </a>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Rooms;
