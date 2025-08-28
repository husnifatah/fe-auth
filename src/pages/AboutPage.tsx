import React from 'react';
import { BookOpen, Users, Shield, Star, Mail, Phone, MapPin } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const features = [
    {
      icon: BookOpen,
      title: 'Koleksi Lengkap',
      description: 'Ribuan e-book kedokteran dari penerbit terpercaya dunia dengan kualitas terjamin.',
    },
    {
      icon: Shield,
      title: 'Keamanan Terjamin',
      description: 'Platform aman dengan enkripsi tingkat militer dan sistem pembayaran yang terpercaya.',
    },
    {
      icon: Users,
      title: 'Komunitas Besar',
      description: 'Bergabung dengan ribuan mahasiswa kedokteran dan tenaga medis di seluruh Indonesia.',
    },
    {
      icon: Star,
      title: 'Kualitas Terbaik',
      description: 'Semua e-book telah melalui kurasi ketat untuk memastikan kualitas konten dan relevansi.',
    },
  ];

  const team = [
    {
      name: 'Dr. Sarah Ahmad, M.D.',
      role: 'Founder & CEO',
      description: 'Dokter spesialis dengan pengalaman 15 tahun dalam bidang pendidikan kedokteran.',
      image: 'https://images.pexels.com/photos/5452268/pexels-photo-5452268.jpeg?auto=compress&cs=tinysrgb&w=300',
    },
    {
      name: 'Prof. Budi Santoso, Ph.D.',
      role: 'Chief Medical Officer',
      description: 'Profesor kedokteran dengan fokus pada pengembangan kurikulum medis modern.',
      image: 'https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=300',
    },
    {
      name: 'Maria Sari, M.Kom.',
      role: 'Chief Technology Officer',
      description: 'Teknologi expert dengan pengalaman 10 tahun mengembangkan platform edukasi digital.',
      image: 'https://images.pexels.com/photos/5452219/pexels-photo-5452219.jpeg?auto=compress&cs=tinysrgb&w=300',
    },
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-blue-900/20 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-6">
              Tentang <span className="text-blue-600 dark:text-blue-400">edookstore</span>
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Kami berkomitmen untuk menyediakan akses mudah dan terjangkau ke e-book kedokteran
              berkualitas tinggi untuk mendukung pendidikan medis di Indonesia.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-6">
                Misi Kami
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                edookstore lahir dari keprihatinan terhadap sulitnya akses ke buku-buku kedokteran
                berkualitas yang seringkali mahal dan sulit ditemukan. Kami percaya bahwa pendidikan
                kedokteran yang berkualitas harus dapat diakses oleh semua orang.
              </p>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                Dengan teknologi digital, kami menghadirkan solusi yang memungkinkan mahasiswa
                kedokteran dan tenaga medis di seluruh Indonesia untuk mengakses ribuan e-book
                kedokteran dengan mudah, cepat, dan terjangkau.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start">
                  <BookOpen className="h-6 w-6 text-blue-600 dark:text-blue-400 mr-3 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-300">
                    Menyediakan akses ke e-book kedokteran berkualitas tinggi
                  </span>
                </li>
                <li className="flex items-start">
                  <Shield className="h-6 w-6 text-blue-600 dark:text-blue-400 mr-3 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-300">
                    Menjamin keamanan dan legalitas setiap e-book yang tersedia
                  </span>
                </li>
                <li className="flex items-start">
                  <Users className="h-6 w-6 text-blue-600 dark:text-blue-400 mr-3 mt-0.5" />
                  <span className="text-gray-700 dark:text-gray-300">
                    Membangun komunitas pembelajar kedokteran yang saling mendukung
                  </span>
                </li>
              </ul>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="Medical Education"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Mengapa Memilih edookstore?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Kami memberikan pengalaman terbaik dalam mengakses e-book kedokteran
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 bg-white dark:bg-gray-900 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300"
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

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Tim Kami
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Dipimpin oleh para ahli berpengalaman di bidang kedokteran dan teknologi
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div
                key={index}
                className="text-center bg-white dark:bg-gray-800 p-8 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-6 object-cover"
                />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {member.name}
                </h3>
                <p className="text-blue-600 dark:text-blue-400 font-medium mb-4">
                  {member.role}
                </p>
                <p className="text-gray-600 dark:text-gray-400">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Hubungi Kami
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Ada pertanyaan? Kami siap membantu Anda
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 bg-white dark:bg-gray-900 rounded-xl">
              <Mail className="h-12 w-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Email
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                info@edookstore.com
              </p>
            </div>
            <div className="text-center p-6 bg-white dark:bg-gray-900 rounded-xl">
              <Phone className="h-12 w-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Telepon
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                +62 812-3456-7890
              </p>
            </div>
            <div className="text-center p-6 bg-white dark:bg-gray-900 rounded-xl">
              <MapPin className="h-12 w-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Alamat
              </h3>
              <p className="text-gray-600 dark:text-gray-400">
                Jakarta, Indonesia
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};