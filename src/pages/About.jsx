import React from 'react';
import { motion } from 'framer-motion';
import SectionHeader from '../components/SectionHeader';
import Card from '../components/Card';
import { teamMembers } from '../utils/constants';
import { Heart, Building, Globe } from 'lucide-react';

const About = () => {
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
      {/* Hero Section for About */}
      <section className="relative bg-gradient-to-br from-primary to-purple-900 text-white py-20 md:py-24 text-center">
        <div className="container mx-auto px-4 md:px-8 lg:px-16">
          <motion.h1
            className="text-4xl md:text-5xl font-bold mb-4"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            Tentang Kami
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            Misi kami adalah menyebarkan kedamaian dan pemahaman melalui nilai-nilai universal cinta dan agama.
          </motion.p>
        </div>
      </section>

      {/* Company Story Section */}
      <section className="section-padding container mx-auto">
        <SectionHeader
          title="Kisah Kami"
          subtitle="Berawal dari sebuah visi untuk menyatukan hati dan pikiran, kami hadir untuk menjadi jembatan spiritual bagi Anda."
        />
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={itemVariants}>
            <p className="text-dark text-lg leading-relaxed mb-4">
              Didirikan pada tahun 2020, "Tentang Cinta dan Agama" bermula dari keinginan kuat untuk menyediakan platform yang mendalam dan inklusif bagi siapa saja yang mencari pencerahan spiritual dan bimbingan hidup. Kami percaya bahwa cinta adalah fondasi dari semua ajaran agama, dan melalui pemahaman yang benar, kita dapat mencapai harmoni dalam diri dan dengan sesama.
            </p>
            <p className="text-dark text-lg leading-relaxed">
              Tim kami terdiri dari para ahli di bidang teologi, psikologi, dan pengembangan diri, yang berdedikasi untuk menyajikan konten yang relevan, praktis, dan menginspirasi. Kami berkomitmen untuk menciptakan ruang yang aman dan mendukung bagi setiap individu untuk tumbuh dan berkembang secara spiritual.
            </p>
          </motion.div>
          <motion.div variants={itemVariants}>
            <img
              src="/images/gallery-5.svg" // Placeholder image
              alt="Our Story"
              className="rounded-lg shadow-lg w-full h-auto object-cover"
              loading="lazy"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Values Section */}
      <section className="section-padding bg-secondary">
        <SectionHeader
          title="Nilai-Nilai Kami"
          subtitle="Prinsip-prinsip yang menjadi landasan setiap langkah dan layanan yang kami berikan."
        />
        <motion.div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.div variants={itemVariants}>
            <Card className="p-6 flex flex-col items-center">
              <Heart size={48} className="text-accent mb-4" />
              <h3 className="text-xl font-semibold text-primary mb-2">Cinta Kasih</h3>
              <p className="text-dark text-sm">
                Menyebarkan kasih sayang dan empati sebagai inti dari setiap interaksi dan ajaran.
              </p>
            </Card>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Card className="p-6 flex flex-col items-center">
              <Building size={48} className="text-accent mb-4" />
              <h3 className="text-xl font-semibold text-primary mb-2">Integritas</h3>
              <p className="text-dark text-sm">
                Menjunjung tinggi kejujuran, transparansi, dan etika dalam semua aspek.
              </p>
            </Card>
          </motion.div>
          <motion.div variants={itemVariants}>
            <Card className="p-6 flex flex-col items-center">
              <Globe size={48} className="text-accent mb-4" />
              <h3 className="text-xl font-semibold text-primary mb-2">Inklusivitas</h3>
              <p className="text-dark text-sm">
                Merangkul keberagaman dan menghormati setiap individu tanpa memandang latar belakang.
              </p>
            </Card>
          </motion.div>
        </motion.div>
      </section>

      {/* Team Section */}
      <section className="section-padding container mx-auto">
        <SectionHeader
          title="Tim Kami"
          subtitle="Para individu berdedikasi di balik 'Tentang Cinta dan Agama' yang siap membimbing Anda."
        />
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {teamMembers.map((member, index) => (
            <motion.div key={index} variants={itemVariants}>
              <Card className="p-6 text-center">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover border-4 border-accent"
                  loading="lazy"
                />
                <h3 className="text-xl font-semibold text-primary mb-1">{member.name}</h3>
                <p className="text-accent mb-2">{member.role}</p>
                <p className="text-dark text-sm">{member.description}</p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
};

export default About;