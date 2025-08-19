import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/Button';
import Card from '../components/Card';
import { servicesData, testimonialsData } from '../utils/constants';

function Home() {
  const headlineVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const wordVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <div className="font-body">
      {/* Hero Section */}
      <section
        className="relative h-screen bg-hero-gradient bg-cover bg-center flex items-center justify-center text-center text-white"
        aria-label="Hero section with luxury home background"
      >
        <div className="absolute inset-0 bg-black opacity-40"></div>
        <div className="relative z-10 container">
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-7xl font-bold mb-6 leading-tight font-sans"
            variants={headlineVariants}
            initial="hidden"
            animate="visible"
          >
            {"Wujudkan Impian Rumah Mewah Anda".split(" ").map((word, i) => (
              <motion.span key={i} className="inline-block mr-2" variants={wordVariants}>
                {word}
              </motion.span>
            ))}
          </motion.h1>
          <motion.p
            className="text-lg sm:text-xl lg:text-2xl mb-10 max-w-3xl mx-auto font-body"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            Kami adalah mitra terpercaya Anda dalam menciptakan hunian eksklusif dengan desain tak tertandingi dan kualitas premium.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.6 }}
          >
            <Button as={Link} to="/contact" variant="primary">
              Konsultasi Sekarang
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Services Preview Section */}
      <section className="py-16 bg-accent">
        <div className="container">
          <h2 className="text-4xl font-bold text-center text-secondary mb-12">Layanan Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.slice(0, 3).map((service, index) => (
              <Card
                key={index}
                title={service.title}
                description={service.description}
                imageUrl={service.imageUrl}
              />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button as={Link} to="/services" variant="outline">
              Lihat Semua Layanan
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <h2 className="text-4xl font-bold text-center text-secondary mb-12">Apa Kata Klien Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonialsData.map((testimonial, index) => (
              <Card key={index} className="bg-gray-50 p-6">
                <p className="text-text-light italic mb-4">"{testimonial.quote}"</p>
                <p className="font-semibold text-secondary">- {testimonial.name}</p>
                <p className="text-sm text-text-light">{testimonial.title}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 bg-primary text-white text-center">
        <div className="container">
          <h2 className="text-4xl font-bold mb-6">Wujudkan Rumah Impian Anda Hari Ini</h2>
          <p className="text-xl mb-8 max-w-3xl mx-auto">
            Jangan tunda lagi untuk memiliki hunian mewah yang Anda dambakan. Hubungi kami untuk konsultasi gratis.
          </p>
          <Button as={Link} to="/contact" variant="secondary">
            Hubungi Kami
          </Button>
        </div>
      </section>
    </div>
  );
}

export default Home;