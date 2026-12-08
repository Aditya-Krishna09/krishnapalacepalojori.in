import { useState } from "react";
import { MapPin, Phone, Mail, Instagram, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { createWhatsAppUrl } from "@/lib/whatsapp";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    type: "Room Booking",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = [
      "Hello Krishna Palace, I'd like to make an inquiry.",
      `Name: ${formData.name}`,
      `Phone: ${formData.phone}`,
      ...(formData.email ? [`Email: ${formData.email}`] : []),
      `Inquiry: ${formData.type}`,
      `Message: ${formData.message}`,
    ].join("\n");
    window.location.assign(createWhatsAppUrl(message));
  };

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[40vh] md:h-[50vh] flex items-center justify-center overflow-hidden mt-16 md:mt-20 bg-primary">
        <div className="relative z-10 container mx-auto px-5 text-center animate-fade-in-up">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl font-bold text-primary-foreground mb-3 md:mb-4">Contact Us</h1>
          <p className="text-base md:text-xl text-gold-light">We're Here to Help You</p>
        </div>
      </section>

      {/* Contact Information & Form */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-5">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-16">
            {/* Contact Info */}
            <div>
              <h2 className="font-serif text-2xl md:text-4xl font-bold mb-5 md:mb-8">Get in Touch</h2>
              <p className="text-sm md:text-lg text-muted-foreground mb-6 md:mb-8 leading-relaxed">
                Reach out for bookings, events, or any questions. Our team will respond promptly.
              </p>

              <div className="space-y-4 md:space-y-6">
                <Card className="hover-lift">
                  <CardContent className="p-4 md:p-6 flex items-start space-x-3 md:space-x-4">
                    <MapPin className="w-5 h-5 md:w-6 md:h-6 text-gold mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-sm md:text-base mb-1 md:mb-2">Address</h3>
                      <p className="text-xs md:text-sm text-muted-foreground">
                        Krishna Palace, Near Bharat Petrol Pump,<br />
                        Nawadih, Palojori, Deoghar - 814146
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover-lift">
                  <CardContent className="p-4 md:p-6 flex items-start space-x-3 md:space-x-4">
                    <Phone className="w-5 h-5 md:w-6 md:h-6 text-gold mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-sm md:text-base mb-1 md:mb-2">Phone / WhatsApp</h3>
                      <a href="tel:+919939140758" className="text-xs md:text-sm text-muted-foreground hover-gold transition-colors">+91 9939140758</a>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover-lift">
                  <CardContent className="p-4 md:p-6 flex items-start space-x-3 md:space-x-4">
                    <Mail className="w-5 h-5 md:w-6 md:h-6 text-gold mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-sm md:text-base mb-1 md:mb-2">Email</h3>
                      <a href="mailto:krishnapalacepalojori@gmail.com" className="text-xs md:text-sm text-muted-foreground hover-gold transition-colors">krishnapalacepalojori@gmail.com</a>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover-lift">
                  <CardContent className="p-4 md:p-6 flex items-start space-x-3 md:space-x-4">
                    <Instagram className="w-5 h-5 md:w-6 md:h-6 text-gold mt-0.5 flex-shrink-0" />
                    <div>
                      <h3 className="font-semibold text-sm md:text-base mb-1 md:mb-2">Instagram</h3>
                      <a href="https://instagram.com/krishnapalacepalojori" target="_blank" rel="noopener noreferrer" className="text-xs md:text-sm text-muted-foreground hover-gold transition-colors">@krishnapalacepalojori</a>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <Card className="shadow-2xl">
                <CardContent className="p-5 md:p-8">
                  <h2 className="font-serif text-xl md:text-3xl font-bold mb-4 md:mb-6">Send Us a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs md:text-sm font-semibold mb-1.5 md:mb-2">Full Name *</label>
                      <Input id="contact-name" name="name" autoComplete="name" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} placeholder="Your name" />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="block text-xs md:text-sm font-semibold mb-1.5 md:mb-2">Phone Number *</label>
                      <Input id="contact-phone" name="phone" autoComplete="tel" required type="tel" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+91 98765 43210" />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-xs md:text-sm font-semibold mb-1.5 md:mb-2">Email</label>
                      <Input id="contact-email" name="email" autoComplete="email" type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="your.email@example.com" />
                    </div>
                    <div>
                      <label htmlFor="contact-type" className="block text-xs md:text-sm font-semibold mb-1.5 md:mb-2">Inquiry Type *</label>
                      <select id="contact-type" name="type" required value={formData.type} onChange={(e) => setFormData({ ...formData, type: e.target.value })} className="w-full h-10 px-3 rounded-md border border-input bg-background text-sm text-white">
                        <option value="Room Booking">Room Booking</option>
                        <option value="Event / Banquet Booking">Event / Banquet Booking</option>
                        <option value="Dining Inquiry">Dining Inquiry</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label htmlFor="contact-message" className="block text-xs md:text-sm font-semibold mb-1.5 md:mb-2">Message *</label>
                      <Textarea id="contact-message" name="message" required value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} placeholder="Tell us about your requirements..." rows={4} />
                    </div>
                    <Button type="submit" variant="gold" size="lg" className="w-full">
                      <Send className="w-4 h-4 mr-2" />
                      Continue in WhatsApp
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Map Section */}
          <div className="mt-10 md:mt-16">
            <h2 className="font-serif text-2xl md:text-4xl font-bold text-center mb-6 md:mb-8">Find Us</h2>
            <Card className="overflow-hidden">
              <CardContent className="p-0">
                <iframe
                  src="https://maps.google.com/maps?q=Krishna%20Palace%2C%20Near%20Bharat%20Petrol%20Pump%2C%20Nawadih%2C%20Palojori%2C%20Deoghar%2C%20Jharkhand%20814146&z=15&output=embed"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Krishna Palace Location"
                  className="w-full md:h-[450px]"
                />
              </CardContent>
            </Card>
            <p className="text-center text-xs md:text-sm text-muted-foreground mt-3 md:mt-4">
              Near Bharat Petrol Pump, Nawadih, Palojori, Deoghar - 814146
            </p>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Contact;
