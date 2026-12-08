import { Link } from "react-router-dom";
import { Building2, Users, Utensils, MapPin, Star, Camera } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import Hero from "@/components/Hero";
import RoomCard3D from "@/components/RoomCard3D";
import heroImage from "@/assets/optimized/hero-hotel.jpg";
import banquetHallImage from "@/assets/banquet-hall.jpg";
import { createWhatsAppUrl, getEventPlanningMessage, getStayInquiryMessage } from "@/lib/whatsapp";
import { publicAsset } from "@/lib/utils";

// Sample Room Data
const ROOMS = [
  {
    title: "Deluxe King Room AC",
    description: "Our Mid-Premium Comfort Category room featuring clean modern interiors and all essential comfort amenities.",
    image: publicAsset("images/rooms/royal-suite.jpg"),
    features: ["1 King Size Bed (Up to 2 Adults, 1 Child)", "Air Conditioning & Free Wi-Fi", "LED TV & Attached Bathroom", "Hot and Cold Water"],
    price: "₹1,300/night",
  },
  {
    title: "Family Room",
    description: "Family Comfort Category with spacious interiors ideally suited for larger groups and families.",
    image: publicAsset("images/rooms/twin-room.png"),
    features: ["2 Double Beds (Up to 4 Adults, 2 Children)", "Air Conditioning & Free Wi-Fi", "LED TV & Attached Bathroom", "Comfortable Bedding"],
    price: "₹1,800/night",
  },
  {
    title: "Deluxe King Room Non AC",
    description: "Budget-Friendly Category offering excellent ventilation, spacious area, and clean interiors.",
    image: publicAsset("images/rooms/deluxe-room.jpg"),
    features: ["1 King Size Bed (Up to 2 Adults, 1 Child)", "Good Ventilation & Free Wi-Fi", "LED TV & Attached Bathroom", "Hot and Cold Water"],
    price: "₹1,000/night",
  }
];

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <Hero />

      {/* Quick Stats */}
      <section className="py-16 md:py-24 bg-[#1A1A1A] border-y border-white/5">
        <div className="container mx-auto px-5">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 text-center">
            {[
              { value: "17+", label: "Comfortable Rooms" },
              { value: "3,000", label: "Sq.ft. Grand Hall" },
              { value: "1,500", label: "Sq.ft. Elite Hall" },
              { value: "400", label: "Sq.ft. Kitchen" },
            ].map((stat, i) => (
              <div key={i} className="animate-fade-in" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="text-3xl md:text-4xl font-serif font-bold text-gold mb-1 md:mb-2">
                  {stat.value}
                </div>
                <p className="text-xs md:text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-24 md:py-32 bg-[#F9F9F9] text-[#111111]">
        <div className="container mx-auto px-5">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="font-serif text-3xl md:text-5xl font-bold mb-5 md:mb-6">
              Welcome to Krishna Palace
            </h2>
            <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-4 md:mb-8">
              Located in the heart of Palojori, near Deoghar, Krishna Palace offers an exceptional
              blend of modern comfort and traditional Indian hospitality. Whether you're visiting
              for a spiritual journey, celebrating life's special moments, or hosting a grand
              event, we provide the perfect setting.
            </p>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 md:py-32 bg-[#1A1A1A] relative">
        <div className="container mx-auto px-5">
          <h2 className="font-serif text-3xl md:text-5xl font-bold text-center mb-10 md:mb-16">
            Why Choose Krishna Palace?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-8">
            {[
              { Icon: Building2, title: "Premium Rooms", desc: "17+ well-appointed rooms with modern amenities, comfortable beds, and attached bathrooms." },
              { Icon: Users, title: "Grand Banquet Halls", desc: "Two elegant halls (3,000 & 1,500 sq.ft.) for weddings, receptions, and special occasions." },
              { Icon: Utensils, title: "Exceptional Dining", desc: "400 sq.ft. professional kitchen serving fresh, hygienic, and delicious cuisine." },
              { Icon: MapPin, title: "Prime Location", desc: "Conveniently located in Palojori with easy access to Deoghar's spiritual sites." },
              { Icon: Star, title: "Warm Hospitality", desc: "Dedicated team ensuring personalized service and attention to every guest's needs." },
              { Icon: Camera, title: "Creator-Friendly", desc: "Special arrangements for influencers with photo-friendly spots and flexible services." },
            ].map(({ Icon, title, desc }, i) => (
              <Card key={i} className="hover-lift hover-glow">
                <CardContent className="p-6 md:p-8 text-center">
                  <Icon className="w-10 h-10 md:w-12 md:h-12 text-gold mx-auto mb-3 md:mb-4" />
                  <h3 className="font-serif text-lg md:text-xl font-semibold mb-2 md:mb-3">{title}</h3>
                  <p className="text-sm md:text-base text-muted-foreground">{desc}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Rooms with 3D Cards */}
      <section className="bg-[#111111] py-24 md:py-32 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-gold/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="container mx-auto px-5 relative z-10">
          <div className="mb-16 flex flex-col items-center justify-center text-center">
            <h2 className="mb-4 font-serif text-4xl font-bold md:text-5xl text-white">
              Luxurious Accommodations
            </h2>
            <p className="max-w-2xl text-lg text-gray-400">
              Our 17+ rooms are designed to provide the ultimate comfort. Each room features premium bedding, modern furnishings, and private bathrooms.
            </p>
          </div>

          <div className="flex flex-col items-center justify-center gap-10 md:flex-row md:flex-wrap">
            {ROOMS.map((room, index) => (
              <RoomCard3D
                key={index}
                title={room.title}
                description={room.description}
                image={room.image}
                features={room.features}
                price={room.price}
              />
            ))}
          </div>

          <div className="mt-16 text-center">
            <Link to="/rooms">
              <Button variant="outline" size="lg" className="border-gold text-gold hover:bg-gold hover:text-black uppercase tracking-wider px-8">
                Explore All Rooms
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Elegant Event Venues */}
      <section className="py-24 md:py-32 relative overflow-hidden bg-[#F9F9F9] text-[#111111]">
        <div className="container mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-center">

            <div className="relative h-[400px] w-full overflow-hidden rounded-2xl shadow-2xl lg:h-[500px]">
              <img src={banquetHallImage} alt="Banquet hall set for a celebration" loading="lazy" className="h-full w-full object-cover" />
              <div className="pointer-events-none absolute inset-0 border border-gold/20 rounded-2xl" />
            </div>

            <div className="flex flex-col justify-center">
              <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4 md:mb-6">
                Elegant Event Venues
              </h2>
              <p className="text-base md:text-lg text-muted-foreground mb-5 md:mb-6 leading-relaxed">
                Host your dream wedding or celebration in our beautifully designed banquet halls
                with professional support and exceptional catering.
              </p>
              <div className="space-y-2.5 mb-6 md:mb-8">
                {["Weddings and receptions", "Corporate meetings", "Birthdays and anniversaries", "Flexible staging and seating"].map((item, i) => (
                  <div key={i} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-gold rounded-full flex-shrink-0" />
                    <p className="text-sm md:text-base text-muted-foreground">{item}</p>
                  </div>
                ))}
              </div>
              <a href={createWhatsAppUrl(getEventPlanningMessage())} target="_blank" rel="noopener noreferrer">
                <Button variant="gold" size="lg" className="w-full sm:w-auto">
                  Plan Your Event
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-[#111111] border-t border-gold/20 text-white relative">
        <div className="absolute inset-0 bg-cover bg-center opacity-10 mix-blend-overlay" style={{ backgroundImage: `url(${heroImage})` }} />
        <div className="container mx-auto px-5 text-center">
          <h2 className="font-serif text-3xl md:text-5xl font-bold mb-4 md:mb-6">
            Ready to Experience Krishna Palace?
          </h2>
          <p className="text-base md:text-xl text-gold-light mb-6 md:mb-8 max-w-2xl mx-auto">
            Message us on WhatsApp to check availability and plan your stay.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={createWhatsAppUrl(getStayInquiryMessage())} target="_blank" rel="noopener noreferrer">
              <Button variant="gold" size="lg" className="w-full sm:w-auto px-8 md:px-12 h-12 md:h-14">
                Book via WhatsApp
              </Button>
            </a>
            <a href="tel:+919939140758">
              <Button
                variant="outline"
                size="lg"
                className="w-full sm:w-auto bg-white/10 border-white text-white hover:bg-white hover:text-primary px-8 md:px-12 h-12 md:h-14"
              >
                Call +91 9939140758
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

export default Home;
