import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../components/Button';
import { galleryImages } from '../utils/constants';
import { X } from 'lucide-react';

function Gallery() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Interior', 'Exterior', 'Landscape'];

  const filteredImages = galleryImages.filter(image =>
    filter === 'All' ? true : image.category === filter
  );

  const openLightbox = (image) => {
    setSelectedImage(image);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'hidden'; // Prevent scrolling
    }
  };

  const closeLightbox = () => {
    setSelectedImage(null);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = 'unset'; // Restore scrolling
    }
  };

  return (
    <div className="font-body">
      {/* Hero Section */}
      <section className="bg-secondary text-white py-20 text-center">
        <div className="container">
          <motion.h1
            className="text-5xl font-bold mb-4 text-primary"
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            Galeri Proyek
          </motion.h1>
          <motion.p
            className="text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Inspirasi Hunian Mewah Anda
          </motion.p>
        </div>
      </section>

      {/* Filter Buttons */}
      <section className="py-8 bg-accent">
        <div className="container text-center">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat) => (
              <Button
                key={cat}
                variant={filter === cat ? 'primary' : 'outline'}
                onClick={() => setFilter(cat)}
                className="px-6 py-2 text-base"
              >
                {cat}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-white">
        <div className="container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="wait">
              {filteredImages.map((image, index) => (
                <motion.div
                  key={image.src}
                  className="relative group cursor-pointer rounded-lg overflow-hidden shadow-lg"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  whileHover={{ scale: 1.03 }}
                  onClick={() => openLightbox(image)}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-white text-xl font-semibold">{image.title}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          {filteredImages.length === 0 && (
            <p className="text-center text-text-light text-xl mt-8">No images found for this category.</p>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-80 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <motion.div
              className="relative max-w-4xl max-h-[90vh] w-full bg-white rounded-lg overflow-hidden"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on image
            >
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 text-white bg-secondary rounded-full p-2 hover:bg-primary transition-colors duration-300 z-10"
                aria-label="Close lightbox"
              >
                <X size={28} />
              </button>
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full h-auto max-h-[80vh] object-contain"
              />
              <div className="p-4 bg-white text-center">
                <h3 className="text-2xl font-semibold text-secondary">{selectedImage.title}</h3>
                <p className="text-text-light mt-2">{selectedImage.description}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default Gallery;