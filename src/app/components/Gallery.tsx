import React from 'react';
import { motion } from 'motion/react';
import fumigationImg from "figma:asset/853f1a8dcba4c60f12763afb4d9d8dae81d59dc9.png";
import movingBoxesImg from "figma:asset/7046be4766345f027602f9c13a6f72b0e7f2ba0c.png";

export function Gallery() {
  const galleryItems = [
    {
      image: fumigationImg,
      title: "Professional Fumigation Services in Nairobi",
      description: "Comprehensive residential pest control and fumigation for bedbugs, cockroaches, and rodents in Kilimani homes",
      alt: "Bedroom fumigation service - Daily Movers Fumigation Nairobi"
    },
    {
      image: movingBoxesImg,
      title: "Expert House Moving & Packing Services",
      description: "Safe handling and professional packing of household items, furniture, and valuables for residential moves in Nairobi",
      alt: "Professional house moving and packing service - Kilimani Nairobi"
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Our Moving & Fumigation Work in Nairobi
          </h2>
          <p className="text-lg text-gray-600">
            Real photos from our professional moving and fumigation projects across Kilimani, Westlands, and Nairobi. 
            See the quality and care we bring to every residential and commercial job.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {galleryItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="group relative overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-200">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}