import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronLeft, ChevronRight, Maximize, Minimize } from 'lucide-react';
import { Button } from '../components/ui/Button';
import { demoBooks } from '../data/books';

export const PDFViewerPage: React.FC = () => {
  const { bookId } = useParams();
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const totalPages = 150; // Mock total pages

  const book = demoBooks.find(b => b.id === bookId);

  if (!book) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            E-book Tidak Ditemukan
          </h2>
          <Button onClick={() => navigate('/dashboard')}>
            Kembali ke Dashboard
          </Button>
        </div>
      </div>
    );
  }

  const handlePageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const page = parseInt(e.target.value);
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  return (
    <div className={`bg-gray-100 dark:bg-gray-900 ${isFullscreen ? 'fixed inset-0 z-50' : 'min-h-screen'}`}>
      {/* Top Toolbar */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
            >
              <ArrowLeft className="h-6 w-6" />
            </button>
            <h1 className="text-lg font-semibold text-gray-900 dark:text-white truncate">
              {book.title}
            </h1>
          </div>
          <button
            onClick={toggleFullscreen}
            className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
          >
            {isFullscreen ? <Minimize className="h-6 w-6" /> : <Maximize className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* PDF Viewer Area */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="bg-white dark:bg-gray-800 shadow-2xl rounded-lg overflow-hidden max-w-4xl w-full">
          <div className="aspect-[8.5/11] bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 flex items-center justify-center relative">
            {/* Mock PDF Content */}
            <div className="text-center p-8">
              <div className="mb-6">
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="w-32 h-40 object-cover mx-auto rounded-lg shadow-lg"
                />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                {book.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                by {book.author}
              </p>
              <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-lg">
                <p className="text-blue-800 dark:text-blue-300 mb-2 font-semibold">
                  PDF Viewer Demo
                </p>
                <p className="text-sm text-blue-700 dark:text-blue-400">
                  Halaman {currentPage} dari {totalPages}<br/>
                  Dalam implementasi nyata, konten PDF akan ditampilkan di sini dengan fitur keamanan:
                </p>
                <ul className="text-xs text-blue-600 dark:text-blue-400 mt-2 space-y-1">
                  <li>• Tidak dapat mengunduh atau menyimpan</li>
                  <li>• Tidak dapat mencetak</li>
                  <li>• Tidak dapat memilih atau menyalin teks</li>
                  <li>• Watermark otomatis pada setiap halaman</li>
                </ul>
              </div>
            </div>

            {/* Page Number Indicator */}
            <div className="absolute top-4 right-4 bg-black bg-opacity-50 text-white px-3 py-1 rounded-full text-sm">
              {currentPage} / {totalPages}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Toolbar */}
      <div className="bg-white dark:bg-gray-800 shadow-sm border-t border-gray-200 dark:border-gray-700 px-4 py-3">
        <div className="flex items-center justify-center space-x-4">
          <Button
            variant="secondary"
            size="sm"
            onClick={goToPrevPage}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="h-4 w-4 mr-1" />
            Previous
          </Button>
          
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600 dark:text-gray-400">Page</span>
            <input
              type="number"
              min="1"
              max={totalPages}
              value={currentPage}
              onChange={handlePageChange}
              className="w-16 px-2 py-1 text-center border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
            <span className="text-sm text-gray-600 dark:text-gray-400">of {totalPages}</span>
          </div>

          <Button
            variant="secondary"
            size="sm"
            onClick={goToNextPage}
            disabled={currentPage === totalPages}
          >
            Next
            <ChevronRight className="h-4 w-4 ml-1" />
          </Button>
        </div>
      </div>
    </div>
  );
};