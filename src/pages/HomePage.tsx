import React from 'react';
import { BookOpen, Users, Shield, Star, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { BookCard } from '../components/ui/BookCard';
import { demoBooks } from '../data/books';

export const HomePage: React.FC = () => {
  const navigate = useNavigate();
  const featuredBooks = demoBooks.slice(0, 4);

  const features = [
    {
      icon: BookOpen,
      title: 'Koleksi Lengkap',
      description: 'Ribuan e-book kedokteran dari penerbit terpercaya',
    },
    {
      icon: Shield,
      title: 'Aman & Terpercaya',
      description: 'Platform aman dengan sistem pembayaran terjamin',
    },
    {
      icon: Users,
      title: 'Komunitas Medis',
      description: 'Bergabung dengan ribuan mahasiswa dan dokter',
    },
  ];

  const testimonials = [
    {
      name: 'Dr. Sarah Ahmad',
      role: 'Mahasiswa Kedokteran UI',
      content: 'E-book di edookstore sangat membantu studi saya. Kualitas bagus dan harga terjangkau.',
      rating: 5,
    },
    {
      name: 'Dr. Budi Santoso',
      role: 'Residen RSCM',
      content: 'Koleksi buku kedokterannya lengkap banget. Interface juga user-friendly.',
      rating: 5,
    },
    {
      name: 'Maria Sari',
      role: 'Mahasiswa Kedokteran UGM',
      content: 'Beli e-book di sini praktis dan bisa dibaca kapan saja. Recommended!',
      rating: 5,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-blue-900/20 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
                E-book Kedokteran
                <span className="text-blue-600 dark:text-blue-400"> Lengkap</span>
                <br />
                <span className="text-blue-600 dark:text-blue-400">& Terpercaya</span>
              </h1>
              <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                Platform e-book kedokteran terlengkap untuk mahasiswa dan tenaga medis. 
                Akses ribuan buku berkualitas dengan harga terjangkau.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  size="lg"
                  onClick={() => navigate('/catalog')}
                  className="flex items-center"
                >
                  Jelajahi E-book
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => navigate('/about')}
                >
                  Pelajari Lebih Lanjut
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/4386431/pexels-photo-4386431.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Medical Student Reading"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg">
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full">
                    <BookOpen className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">1000+</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">E-book Tersedia</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Mengapa Memilih edookstore?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Kami berkomitmen memberikan pengalaman terbaik dalam pembelajaran kedokteran digital
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-8 rounded-xl bg-gray-50 dark:bg-gray-800 hover:shadow-lg transition-all duration-300"
              >
                <div className="bg-blue-100 dark:bg-blue-900 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <feature.icon className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              E-book Populer
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Koleksi e-book kedokteran terlaris dan paling dicari
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredBooks.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button
              size="lg"
              onClick={() => navigate('/catalog')}
            >
              Lihat Semua E-book
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Kata Mereka
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Testimoni dari pengguna edookstore
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-800 p-8 rounded-xl"
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-700 dark:text-gray-300 mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-700 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-6">
            Siap Memulai Pembelajaran Digital?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Bergabunglah dengan ribuan mahasiswa kedokteran yang sudah merasakan kemudahan belajar dengan edookstore
          </p>
          <Button
            size="lg"
            variant="secondary"
            onClick={() => navigate('/register')}
          >
            Daftar Sekarang - Gratis!
          </Button>
        </div>
      </section>
    </div>
  );
};