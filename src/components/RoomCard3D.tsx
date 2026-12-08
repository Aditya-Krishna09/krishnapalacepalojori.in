import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';

interface RoomCard3DProps {
    title: string;
    description: string;
    image: string;
    features: string[];
    price?: string;
}

export default function RoomCard3D({ title, description, image, features, price }: RoomCard3DProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const [isHovered, setIsHovered] = useState(false);

    // Mouse position
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    // Smooth spring physics for rotation
    const mouseXSpring = useSpring(x, { stiffness: 100, damping: 20 });
    const mouseYSpring = useSpring(y, { stiffness: 100, damping: 20 });

    // Map mouse position to rotation angle (-5 to 5 degrees) - softer for luxury
    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["5deg", "-5deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-5deg", "5deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();

        const width = rect.width;
        const height = rect.height;

        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        setIsHovered(false);
        x.set(0);
        y.set(0);
    };

    return (
        <Link to="/rooms" aria-label={`View ${title} details`} className="block w-full max-w-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold">
          <motion.div
              ref={cardRef}
              onMouseMove={handleMouseMove}
              onMouseEnter={() => setIsHovered(true)}
              onMouseLeave={handleMouseLeave}
              style={{
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                  willChange: "transform"
              }}
              className="group relative h-[480px] w-full cursor-pointer"
          >
            {/* Main Card Content */}
            <div
                className="absolute inset-0 overflow-hidden bg-[#1A1A1A] border border-white/5 shadow-2xl transition-all duration-500"
                style={{ transform: "translateZ(0px)" }}
            >
                {/* Background Image with Parallax */}
                <motion.img
                    src={image}
                    alt={`${title} accommodation`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-x-0 top-0 h-[60%] w-full object-cover object-center"
                    style={{
                        scale: isHovered ? 1.05 : 1,
                    }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                />

                {/* Subtle Gradient Overlay on Image */}
                <div className="absolute inset-x-0 top-0 h-[60%] bg-gradient-to-t from-[#1A1A1A] to-transparent pointer-events-none" />

                {/* Vertical Gold Line Aesthetic */}
                <div className="absolute top-0 left-1/2 w-[1px] h-12 bg-white/20 -translate-x-1/2 pointer-events-none z-10" />

                {/* Content Layer */}
                <div
                    className="absolute inset-x-0 bottom-0 h-[50%] flex flex-col justify-end p-8 bg-[#1A1A1A]"
                    style={{ transform: "translateZ(30px)" }} 
                >
                    <div className="mb-2 flex flex-col items-center text-center">
                        <h3 className="font-serif text-2xl font-medium tracking-wide text-white mb-1 group-hover:text-[#A68945] transition-colors">{title}</h3>
                        {price && <span className="font-sans text-xs tracking-widest text-[#A68945] uppercase">{price}</span>}
                    </div>

                    <p className="mb-6 font-sans text-xs font-light leading-relaxed text-gray-400 text-center line-clamp-2">{description}</p>

                    <div className="mt-auto pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 absolute inset-0 flex items-center justify-center bg-[#1A1A1A]/80 backdrop-blur-sm z-20">
                         <div className="text-white text-xs uppercase tracking-[0.2em] border-b border-[#A68945] pb-1">
                             Discover More
                         </div>
                    </div>
                </div>
            </div>
            
            {/* Outline box that offsets on hover for luxury feel */}
            <div className="absolute inset-0 border border-[#A68945]/0 pointer-events-none transition-all duration-500 transform group-hover:translate-x-2 group-hover:translate-y-2 group-hover:border-[#A68945]/30 z-[-1]" />
          </motion.div>
        </Link>
    );
}
