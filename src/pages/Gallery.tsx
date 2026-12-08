import { useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import heroImage from "@/assets/optimized/hero-hotel.jpg";
import roomDeluxeImage from "@/assets/optimized/room-deluxe.jpg";
import roomDoubleImage from "@/assets/optimized/room-double.jpg";
import roomTwinImage from "@/assets/optimized/room-twin.jpg";
import roomStandardImage from "@/assets/optimized/room-standard.jpg";
import roomComfortImage from "@/assets/optimized/room-comfort.jpg";
import banquetHallImage from "@/assets/banquet-hall.jpg";
import { publicAsset } from "@/lib/utils";

const Gallery = () => {
  const images = [
    { src: heroImage, title: "Krishna Palace Exterior", category: "Hotel" },
    { src: roomDeluxeImage, title: "Premium Deluxe Room", category: "Rooms" },
    { src: roomDoubleImage, title: "Deluxe Double Room", category: "Rooms" },
    { src: roomTwinImage, title: "Twin Bed Room", category: "Rooms" },
    { src: roomStandardImage, title: "Standard Room", category: "Rooms" },
    { src: roomComfortImage, title: "Comfort Room", category: "Rooms" },
    { src: banquetHallImage, title: "Grand Banquet Hall", category: "Events" },
    { src: publicAsset("images/hotel/elite-hall.jpg"), title: "Elite Banquet Hall", category: "Events" },
  ];
  const [selectedImage, setSelectedImage] = useState<(typeof images)[number] | null>(null);

  return (
    <div className="min-h-screen">
      <Navigation />

      {/* Hero Section */}
      <section className="relative h-[40vh] md:h-[50vh] flex items-center justify-center overflow-hidden mt-16 md:mt-20 bg-primary">
        <div className="relative z-10 container mx-auto px-5 text-center animate-fade-in-up">
          <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl font-bold text-primary-foreground mb-3 md:mb-4">Gallery</h1>
          <p className="text-base md:text-xl text-gold-light">Explore Our Beautiful Spaces</p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-12 md:py-20">
        <div className="container mx-auto px-5">
          <div className="max-w-4xl mx-auto text-center mb-10 md:mb-16">
            <h2 className="font-serif text-2xl md:text-4xl font-bold mb-4 md:mb-6">Glimpses of Krishna Palace</h2>
            <p className="text-sm md:text-lg text-muted-foreground">
              Take a visual tour of our elegant hotel, luxurious rooms, and stunning banquet halls.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-6">
            {images.map((image, index) => (
              <button
                key={index}
                type="button"
                aria-label={`View ${image.title}`}
                onClick={() => setSelectedImage(image)}
                className="group relative min-w-0 overflow-hidden rounded-lg text-left shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-40 sm:h-56 md:h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-3 md:p-6 text-white">
                    <p className="text-[10px] md:text-sm text-gold-light font-semibold mb-0.5 md:mb-1">{image.category}</p>
                    <h3 className="font-serif text-xs md:text-xl font-bold">{image.title}</h3>
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Influencer Section */}
          <div className="mt-12 md:mt-20 bg-accent rounded-lg p-6 md:p-12 text-center text-accent-foreground">
            <h2 className="font-serif text-xl md:text-3xl font-bold mb-3 md:mb-4">Content Creators Welcome</h2>
            <p className="text-sm md:text-lg text-muted-foreground mb-5 md:mb-6 max-w-3xl mx-auto">
              Beautiful backdrops, photo-friendly spaces, and personalized support for content creation.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="https://instagram.com/krishnapalacepalojori" target="_blank" rel="noopener noreferrer">
                <Button className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:opacity-90 px-6">
                  Follow on Instagram
                </Button>
              </a>
              <a href="tel:+919939140758">
                <Button variant="gold" className="w-full sm:w-auto px-6">
                  Collaborate With Us
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Dialog open={selectedImage !== null} onOpenChange={(open) => !open && setSelectedImage(null)}>
        <DialogContent className="max-w-5xl border-white/10 bg-[#111111] p-3 text-white sm:p-5">
          {selectedImage && (
            <>
              <DialogTitle className="sr-only">{selectedImage.title}</DialogTitle>
              <DialogDescription className="sr-only">Full-size image from the Krishna Palace gallery.</DialogDescription>
              <img src={selectedImage.src} alt={selectedImage.title} className="max-h-[80vh] w-full rounded-md object-contain" />
              <p className="px-2 pb-1 text-center font-serif text-lg">{selectedImage.title}</p>
            </>
          )}
        </DialogContent>
      </Dialog>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export default Gallery;
