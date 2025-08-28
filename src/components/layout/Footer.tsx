import React from 'react';
import { BookOpen, Mail, Phone, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <BookOpen className="h-8 w-8 text-blue-400" />
              <span className="text-xl font-bold">edookstore</span>
            </div>
            <p className="text-gray-400 mb-4">
              Platform e-book kedokteran terlengkap dan terpercaya untuk mahasiswa kedokteran 
              dan tenaga medis di Indonesia.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <Mail className="h-4 w-4" />
                <span>info@edookstore.com</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <Phone className="h-4 w-4" />
                <span>+62 812-3456-7890</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-400">
                <MapPin className="h-4 w-4" />
                <span>Jakarta, Indonesia</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Link Cepat</h3>
            <ul className="space-y-2">
              <li>
                <a href="/" className="text-gray-400 hover:text-white transition-colors">
                  Beranda
                </a>
              </li>
              <li>
                <a href="/catalog" className="text-gray-400 hover:text-white transition-colors">
                  Katalog
                </a>
              </li>
              <li>
                <a href="/about" className="text-gray-400 hover:text-white transition-colors">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Kontak
                </a>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Kategori</h3>
            <ul className="space-y-2">
              <li>
                <a href="/catalog?category=anatomy" className="text-gray-400 hover:text-white transition-colors">
                  Anatomi
                </a>
              </li>
              <li>
                <a href="/catalog?category=physiology" className="text-gray-400 hover:text-white transition-colors">
                  Fisiologi
                </a>
              </li>
              <li>
                <a href="/catalog?category=pathology" className="text-gray-400 hover:text-white transition-colors">
                  Patologi
                </a>
              </li>
              <li>
                <a href="/catalog?category=pharmacology" className="text-gray-400 hover:text-white transition-colors">
                  Farmakologi
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 edookstore. Semua hak cipta dilindungi undang-undang.</p>
        </div>
      </div>
    </footer>
  );
};