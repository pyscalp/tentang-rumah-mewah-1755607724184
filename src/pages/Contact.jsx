import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { useForm, FormProvider } from 'react-hook-form';
import Input from '../components/Input';
import Textarea from '../components/Textarea';
import Button from '../components/Button';

function Contact() {
  const methods = useForm();
  const { handleSubmit, reset, formState: { isSubmitting } } = methods;

  const onSubmit = async (data) => {
    console.log('Form data submitted:', data);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    alert('Pesan Anda telah terkirim! Kami akan segera menghubungi Anda.');
    reset();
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
            Hubungi Kami
          </motion.h1>
          <motion.p
            className="text-xl max-w-3xl mx-auto"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Mari wujudkan rumah impian Anda bersama kami.
          </motion.p>
        </div>
      </section>

      {/* Contact Form & Info */}
      <section className="py-16 bg-white">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            className="bg-accent p-8 rounded-lg shadow-lg"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-3xl font-bold text-secondary mb-6">Kirim Pesan</h2>
            <FormProvider {...methods}>
              <form onSubmit={handleSubmit(onSubmit)}>
                <Input
                  name="name"
                  label="Nama Lengkap"
                  placeholder="Masukkan nama Anda"
                  rules={{ required: 'Nama lengkap wajib diisi' }}
                />
                <Input
                  name="email"
                  label="Email"
                  type="email"
                  placeholder="Masukkan email Anda"
                  rules={{
                    required: 'Email wajib diisi',
                    pattern: {
                      value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                      message: 'Alamat email tidak valid',
                    },
                  }}
                />
                <Input
                  name="phone"
                  label="Nomor Telepon"
                  type="tel"
                  placeholder="Masukkan nomor telepon Anda"
                  rules={{ required: 'Nomor telepon wajib diisi' }}
                />
                <Textarea
                  name="message"
                  label="Pesan Anda"
                  placeholder="Tulis pesan Anda di sini..."
                  rows={5}
                  rules={{ required: 'Pesan wajib diisi' }}
                />
                <Button type="submit" variant="primary" className="w-full mt-4" disabled={isSubmitting}>
                  {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
                </Button>
              </form>
            </FormProvider>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            className="flex flex-col justify-between"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white p-8 rounded-lg shadow-lg mb-8">
              <h2 className="text-3xl font-bold text-secondary mb-6">Informasi Kontak</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin size={28} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-secondary">Alamat Kami</h3>
                    <p className="text-text-light">Jl. Kemewahan Indah No. 123, Jakarta, Indonesia</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone size={28} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-secondary">Telepon</h3>
                    <p className="text-text-light">+62 812-3456-7890</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail size={28} className="text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-xl font-semibold text-secondary">Email</h3>
                    <p className="text-text-light">info@rumahmewah.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <motion.div
              className="w-full h-80 bg-gray-200 rounded-lg overflow-hidden shadow-lg"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.326233486026!2d106.8166667147699!3d-6.21999999378415!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f3e4f3e4f3e4%3A0x2e69f3e4f3e4f3e4!2sJakarta%2C%20Indonesia!5e0!3m2!1sen!2sid!4v1678901234567!5m2!1sen!2sid"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps Location"
              ></iframe>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

export default Contact;