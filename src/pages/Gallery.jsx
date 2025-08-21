import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import { X } from 'lucide-react';

const galleryImages = [
  { id: 1, src: '/images/gallery-1.svg', alt: 'Abstract spiritual art 1', category: 'Harmony' },
  { id: 2, src: '/images/gallery-2.svg', alt: 'Abstract spiritual art 2', category: 'Guidance' },
  { id: 3, src: '/images/gallery-3.svg', alt: 'Abstract spiritual art 3', category: 'Peace' },
  { id: 4, src: '/images/gallery-4.svg', alt: 'Abstract spiritual art 4', category: 'Harmony' },
  { id: 5, src: '/images/gallery-5.svg', alt: 'Abstract spiritual art 5', category: 'Guidance' },
  { id: 6, src: '/images/gallery-6.svg', alt: 'Abstract spiritual art 6', category: 'Peace' },
  { id: 7, src: '/images/gallery-1.svg', alt: 'Abstract spiritual art 7', category: 'Harmony' },
  { id: 8, src: '/images/gallery-2.svg', alt: 'Abstract spiritual art 8', category: 'Guidance' },
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...new Set(galleryImages.map(img => img.category))];

  const filteredImages = filter === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === filter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.05,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  const lightboxVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  return (
    <div className="bg-light">
      {/* Hero Section for Gallery */}
      <section className="relative bg-gradient-to-br from-primary to-purple-900 text-white py-20 md:py-24 text-center">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Galeri Kami
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Jelajahi koleksi visual yang merepresentasikan harmoni, kedamaian, dan inspirasi spiritual.
          </motion.p>
        </div>
      </section>

      <section className="section-padding container mx-auto">
        <SectionHeader
          title="Karya Visual Kami"
          subtitle="Sebuah koleksi gambar yang mencerminkan esensi dari cinta dan agama."
        />

        {/* Category Filters */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-semibold transition-colors duration-300
                ${filter === cat ? 'bg-primary text-white' : 'bg-secondary text-dark hover:bg-primary hover:text-white'}`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Image Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {filteredImages.map((image) => (
            <motion.div
              key={image.id}
              variants={itemVariants}
              className="relative overflow-hidden rounded-lg shadow-md cursor-pointer group"
              onClick={() => setSelectedImage(image)}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.3 }}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-primary bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300 flex items-center justify-center">
                <p className="text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {image.category}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-50 p-4"
            variants={lightboxVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div
              className="relative max-w-4xl max-h-[90vh] bg-white rounded-lg overflow-hidden"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()} // Prevent closing when clicking on image
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 text-white bg-primary rounded-full p-2 hover:bg-opacity-80 transition-colors duration-300 z-10"
                aria-label="Close image"
              >
                <X size={24} />
              </button>
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full h-full object-contain"
              />
              <div className="p-4 text-center bg-white text-dark">
                <p className="font-semibold">{selectedImage.alt}</p>
                <p className="text-sm text-gray-600">{selectedImage.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;