import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import { teamMembers, valuesData } from '../utils/constants';

function About() {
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
            Tentang Kami
          </motion.h1>
          <motion.p
            className="text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Membangun Warisan Kemewahan dan Keunggulan
          </motion.p>
        </div>
      </section>

      {/* Company Story */}
      <section className="py-16 bg-white">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl font-bold text-secondary mb-6">Kisah Kami</h2>
            <p className="text-text-light leading-relaxed mb-4">
              Rumah Mewah didirikan dengan visi untuk mendefinisikan ulang standar kemewahan dalam arsitektur dan desain interior. Berawal dari hasrat untuk menciptakan hunian yang tidak hanya indah secara estetika tetapi juga fungsional dan nyaman, kami telah tumbuh menjadi nama terkemuka di industri properti mewah.
            </p>
            <p className="text-text-light leading-relaxed">
              Setiap proyek adalah kanvas bagi kami untuk mewujudkan impian klien, menggabungkan keahlian teknis dengan sentuhan artistik. Kami bangga dengan warisan keunggulan, inovasi, dan dedikasi kami terhadap kepuasan klien.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="/images/gallery-1.svg" // Placeholder image
              alt="Luxury home interior"
              className="rounded-lg shadow-xl w-full h-auto object-cover"
              loading="lazy"
            />
          </motion.div>
        </div>
      </section>

      {/* Values & Mission */}
      <section className="py-16 bg-accent">
        <div className="container">
          <h2 className="text-4xl font-bold text-center text-secondary mb-12">Nilai & Misi Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {valuesData.map((value, index) => (
              <Card key={index} className="text-center p-6">
                <h3 className="text-2xl font-semibold text-primary mb-3">{value.title}</h3>
                <p className="text-text-light">{value.description}</p>
              </Card>
            ))}
          </div>
          <motion.div
            className="mt-12 text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <h3 className="text-3xl font-bold text-secondary mb-4">Misi Kami</h3>
            <p className="text-xl text-text-light max-w-3xl mx-auto">
              Untuk menjadi pemimpin dalam pengembangan properti mewah, memberikan solusi inovatif dan berkelanjutan yang melampaui ekspektasi, sambil membangun hubungan jangka panjang dengan klien kami berdasarkan kepercayaan dan integritas.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <h2 className="text-4xl font-bold text-center text-secondary mb-12">Tim Kami</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <Card key={index} className="text-center">
                <img
                  src={member.imageUrl}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                  loading="lazy"
                />
                <h3 className="text-xl font-semibold text-secondary mb-1">{member.name}</h3>
                <p className="text-primary text-sm font-medium">{member.position}</p>
                <p className="text-text-light text-sm mt-2">{member.bio}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;