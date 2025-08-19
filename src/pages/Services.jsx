import React from 'react';
import { motion } from 'framer-motion';
import Card from '../components/Card';
import Button from '../components/Button';
import { servicesData, pricingPlans } from '../utils/constants';
import { Check } from 'lucide-react';

function Services() {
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
            Layanan Kami
          </motion.h1>
          <motion.p
            className="text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Solusi Komprehensif untuk Hunian Mewah Anda
          </motion.p>
        </div>
      </section>

      {/* Service Cards Section */}
      <section className="py-16 bg-white">
        <div className="container">
          <h2 className="text-4xl font-bold text-center text-secondary mb-12">Penawaran Eksklusif Kami</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesData.map((service, index) => (
              <Card
                key={index}
                title={service.title}
                description={service.description}
                imageUrl={service.imageUrl}
              >
                <ul className="mt-4 space-y-2 text-text-light">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <Check size={20} className="text-primary mr-2" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 bg-accent">
        <div className="container">
          <h2 className="text-4xl font-bold text-center text-secondary mb-12">Rencana Harga Fleksibel</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-lg shadow-lg p-8 text-center flex flex-col"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <h3 className="text-3xl font-bold text-secondary mb-4">{plan.name}</h3>
                <p className="text-5xl font-bold text-primary mb-6">
                  {plan.price}
                  <span className="text-xl text-text-light font-normal">/{plan.unit}</span>
                </p>
                <p className="text-text-light mb-6">{plan.description}</p>
                <ul className="space-y-3 text-text-light flex-grow mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center justify-center">
                      <Check size={20} className="text-primary mr-2" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button variant={plan.name === 'Premium' ? 'primary' : 'outline'}>
                  Pilih Rencana
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default Services;