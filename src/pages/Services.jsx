import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import Button from '../components/Button';
import { servicesData, pricingPlans } from '../utils/constants';
import { Check } from 'lucide-react';

const Services = () => {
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
      {/* Hero Section for Services */}
      <section className="relative bg-gradient-to-br from-primary to-purple-900 text-white py-20 md:py-24 text-center">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Layanan Kami
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Kami menyediakan berbagai program dan bimbingan untuk mendukung pertumbuhan spiritual dan personal Anda.
          </motion.p>
        </div>
      </section>

      {/* Service Cards Section */}
      <section className="section-padding container mx-auto">
        <SectionHeader
          title="Program Bimbingan Kami"
          subtitle="Temukan program yang paling sesuai dengan kebutuhan Anda untuk mencapai kedamaian batin."
        />
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {servicesData.map((service, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="flex flex-col items-center text-center p-6">
                <img src={service.icon} alt={service.title} className="w-24 h-24 mb-4" loading="lazy" />
                <h3 className="text-2xl font-semibold text-primary mb-2">{service.title}</h3>
                <p className="text-dark text-base">{service.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Pricing Section */}
      <section className="section-padding bg-secondary">
        <SectionHeader
          title="Pilihan Paket"
          subtitle="Pilih paket yang paling sesuai dengan perjalanan spiritual Anda."
        />
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {pricingPlans.map((plan, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="p-8 flex flex-col items-center text-center h-full">
                <h3 className="text-2xl font-bold text-primary mb-4">{plan.name}</h3>
                <p className="text-4xl font-extrabold text-accent mb-6">
                  {plan.price}
                </p>
                <ul className="text-dark text-left space-y-3 mb-8 flex-grow">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <Check size={20} className="text-primary mr-2 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button variant="primary" className="w-full mt-auto">
                  {plan.buttonText}
                </Button>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="section-padding container mx-auto">
        <SectionHeader
          title="Mengapa Memilih Kami?"
          subtitle="Kami berkomitmen untuk memberikan pengalaman spiritual yang otentik dan transformatif."
        />
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={itemVariants}>
            <ul className="space-y-6 text-lg text-dark">
              <li className="flex items-start">
                <Check size={24} className="text-primary mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-xl text-primary">Pendekatan Holistik</h4>
                  <p className="text-base">
                    Menggabungkan aspek spiritual, emosional, dan mental untuk pertumbuhan seutuhnya.
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <Check size={24} className="text-primary mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-xl text-primary">Bimbingan Personal</h4>
                  <p className="text-base">
                    Sesi konsultasi yang disesuaikan dengan kebutuhan dan perjalanan unik setiap individu.
                  </p>
                </div>
              </li>
              <li className="flex items-start">
                <Check size={24} className="text-primary mr-3 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-xl text-primary">Komunitas Mendukung</h4>
                  <p className="text-base">
                    Bergabunglah dengan komunitas yang positif dan saling mendukung dalam perjalanan spiritual.
                  </p>
                </div>
              </li>
            </ul>
          </motion.div>
          <motion.div variants={itemVariants}>
            <img
              src="/images/gallery-6.svg" // Placeholder image
              alt="Why Choose Us"
              className="rounded-lg shadow-lg w-full h-auto object-cover"
              loading="lazy"
            />
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};

export default Services;