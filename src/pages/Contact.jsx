import React from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import Button from '../components/Button';
import { Mail, Phone, MapPin } from 'lucide-react';
import { socialLinks } from '../utils/constants';
import * as LucideIcons from 'lucide-react';

const Contact = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm();

  const onSubmit = (data) => {
    console.log(data);
    alert('Pesan Anda telah terkirim! (Simulasi)');
    reset();
  };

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
      {/* Hero Section for Contact */}
      <section className="relative bg-gradient-to-br from-primary to-purple-900 text-white py-20 md:py-24 text-center">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Hubungi Kami
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Kami siap mendengarkan dan membantu Anda. Jangan ragu untuk menghubungi kami.
          </motion.p>
        </div>
      </section>

      <section className="section-padding container mx-auto">
        <SectionHeader
          title="Kirim Pesan Kepada Kami"
          subtitle="Isi formulir di bawah ini atau gunakan informasi kontak kami."
        />

        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-12"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {/* Contact Form */}
          <motion.div variants={itemVariants}>
            <form onSubmit={handleSubmit(onSubmit)} className="bg-white p-8 rounded-lg shadow-md">
              <div className="mb-6">
                <label htmlFor="name" className="block text-dark text-sm font-semibold mb-2">Nama Lengkap</label>
                <input
                  type="text"
                  id="name"
                  {...register('name', { required: 'Nama lengkap wajib diisi' })}
                  className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Nama Lengkap Anda"
                />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
              </div>
              <div className="mb-6">
                <label htmlFor="email" className="block text-dark text-sm font-semibold mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  {...register('email', {
                    required: 'Email wajib diisi',
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                      message: 'Format email tidak valid'
                    }
                  })}
                  className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="email@contoh.com"
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
              </div>
              <div className="mb-6">
                <label htmlFor="subject" className="block text-dark text-sm font-semibold mb-2">Subjek</label>
                <input
                  type="text"
                  id="subject"
                  {...register('subject', { required: 'Subjek wajib diisi' })}
                  className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${errors.subject ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Subjek Pesan Anda"
                />
                {errors.subject && <p className="text-red-500 text-xs mt-1">{errors.subject.message}</p>}
              </div>
              <div className="mb-6">
                <label htmlFor="message" className="block text-dark text-sm font-semibold mb-2">Pesan Anda</label>
                <textarea
                  id="message"
                  rows="5"
                  {...register('message', { required: 'Pesan wajib diisi' })}
                  className={`w-full px-4 py-3 border rounded-md focus:outline-none focus:ring-2 focus:ring-primary ${errors.message ? 'border-red-500' : 'border-gray-300'}`}
                  placeholder="Tulis pesan Anda di sini..."
                ></textarea>
                {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message.message}</p>}
              </div>
              <Button type="submit" variant="primary" className="w-full">
                Kirim Pesan
              </Button>
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div variants={itemVariants} className="flex flex-col space-y-8">
            {/* Contact Details */}
            <div className="bg-white p-8 rounded-lg shadow-md">
              <h3 className="text-2xl font-bold text-primary mb-6">Informasi Kontak</h3>
              <ul className="space-y-4 text-dark text-lg">
                <li className="flex items-center">
                  <MapPin size={24} className="text-accent mr-4 flex-shrink-0" />
                  <span>Jl. Kebahagiaan No. 123, Jakarta, Indonesia</span>
                </li>
                <li className="flex items-center">
                  <Phone size={24} className="text-accent mr-4 flex-shrink-0" />
                  <span>+62 812 3456 7890</span>
                </li>
                <li className="flex items-center">
                  <Mail size={24} className="text-accent mr-4 flex-shrink-0" />
                  <span>info@cintadanagama.com</span>
                </li>
              </ul>
              <div className="mt-8">
                <h4 className="text-xl font-semibold text-primary mb-4">Ikuti Kami</h4>
                <div className="flex space-x-6">
                  {socialLinks.map((link) => {
                    const IconComponent = LucideIcons[link.icon];
                    return IconComponent ? (
                      <a
                        key={link.name}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-accent transition-colors duration-300"
                        aria-label={link.name}
                      >
                        <IconComponent size={32} />
                      </a>
                    ) : null;
                  })}
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <motion.div
              className="bg-white rounded-lg shadow-md overflow-hidden"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.368852331589!2d106.8202570749903!3d-6.21570599376662!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3d9f9c9c9c9%3A0x123456789abcdef!2sMonumen%20Nasional!5e0!3m2!1sen!2sid!4v1701000000000!5m2!1sen!2sid"
                width="100%"
                height="350"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Our Location on Map"
              ></iframe>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
};

export default Contact;