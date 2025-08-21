import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button';
import { Link } from 'react-router-dom';

const HeroSection = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  const words = "Membangun Jembatan Antara Cinta dan Agama".split(" ");

  return (
    <section className="relative h-screen flex items-center justify-center text-center overflow-hidden bg-gradient-to-br from-primary to-purple-900 text-white">
      {/* Background Overlay for subtle texture/pattern */}
      <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: "url('/images/gallery-4.svg')" }}></div>
      <div className="absolute inset-0 bg-black opacity-30"></div>

      <motion.div
        className="relative z-10 p-4 max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
          {words.map((word, i) => (
            <motion.span
              key={i}
              variants={itemVariants}
              className="inline-block mr-2"
            >
              {word}
            </motion.span>
          ))}
        </h1>
        <motion.p
          className="text-lg md:text-xl mb-10 max-w-2xl mx-auto"
          variants={itemVariants}
        >
          Kami hadir untuk membimbing Anda menemukan harmoni spiritual dan kebahagiaan sejati melalui pemahaman mendalam tentang cinta dan nilai-nilai agama.
        </motion.p>
        <motion.div variants={itemVariants}>
          <Link to="/services">
            <Button variant="outline" className="text-white border-white hover:bg-white hover:text-primary">
              Jelajahi Layanan Kami
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;