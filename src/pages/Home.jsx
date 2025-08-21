import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import HeroSection from '../components/HeroSection';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import Button from '../components/Button';
import { servicesData, testimonialsData } from '../utils/constants';

const Home = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
  };

  return (
    <div className="bg-light">
      <HeroSection />

      {/* Services Preview Section */}
      <section className="section-padding container mx-auto">
        <SectionHeader
          title="Layanan Kami"
          subtitle="Kami menawarkan berbagai program dan bimbingan untuk mendukung perjalanan spiritual dan personal Anda."
        />
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {servicesData.slice(0, 3).map((service, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="flex flex-col items-center text-center p-6">
                <img src={service.icon} alt={service.title} className="w-20 h-20 mb-4" loading="lazy" />
                <h3 className="text-xl font-semibold text-primary mb-2">{service.title}</h3>
                <p className="text-dark text-sm">{service.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
        <motion.div
          className="text-center mt-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={itemVariants}
        >
          <Link to="/services">
            <Button variant="primary">Lihat Semua Layanan</Button>
          </Link>
        </motion.div>
      </section>

      {/* Testimonials Section */}
      <section className="section-padding bg-secondary">
        <SectionHeader
          title="Apa Kata Mereka?"
          subtitle="Dengarkan pengalaman positif dari mereka yang telah merasakan manfaat bimbingan kami."
          className="text-dark"
        />
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {testimonialsData.map((testimonial, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="p-6">
                <p className="text-dark italic mb-4">"{testimonial.quote}"</p>
                <p className="font-semibold text-primary">{testimonial.author}</p>
                <p className="text-sm text-gray-600">{testimonial.title}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Call to Action Section */}
      <section className="section-padding bg-primary text-white text-center">
        <SectionHeader
          title="Siap Memulai Perjalanan Spiritual Anda?"
          subtitle="Kami siap membantu Anda menemukan kedamaian dan makna hidup. Hubungi kami hari ini!"
          className="text-white"
        />
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.5 }}
          variants={itemVariants}
        >
          <Link to="/contact">
            <Button variant="outline" className="text-white border-white hover:bg-white hover:text-primary">
              Hubungi Kami
            </Button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
};

export default Home;