import React, { useState } from 'react';
import { CreditCard, Wallet, Building, ArrowLeft, CheckCircle } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';

export const CheckoutPage: React.FC = () => {
  const { items, totalPrice, clearCart } = useCart();
  const [paymentMethod, setPaymentMethod] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const navigate = useNavigate();

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const handlePayment = async () => {
    if (!paymentMethod) return;

    setIsProcessing(true);
    
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    setIsProcessing(false);
    setShowSuccess(true);
    clearCart();
  };

  const handleSuccessClose = () => {
    setShowSuccess(false);
    navigate('/dashboard');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
            <Wallet className="h-12 w-12 text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Keranjang Kosong
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Belum ada item di keranjang Anda. Silakan pilih e-book terlebih dahulu.
          </p>
          <Button onClick={() => navigate('/catalog')}>
            Jelajahi Katalog
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 flex items-center">
          <button
            onClick={() => navigate('/catalog')}
            className="mr-4 p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
          >
            <ArrowLeft className="h-6 w-6" />
          </button>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Checkout
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Order Details */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
              Detail Pesanan
            </h2>
            <div className="space-y-4">
              {items.map((item) => (
                <div key={item.book.id} className="flex items-center space-x-4 p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
                  <img
                    src={item.book.coverImage}
                    alt={item.book.title}
                    className="w-16 h-20 object-cover rounded"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 dark:text-white">
                      {item.book.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      by {item.book.author}
                    </p>
                    <p className="text-sm text-blue-600 dark:text-blue-400">
                      {item.book.category}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {formatPrice(item.book.price)}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Qty: {item.quantity}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
              <div className="flex justify-between text-lg font-semibold text-gray-900 dark:text-white">
                <span>Total</span>
                <span>{formatPrice(totalPrice)}</span>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
              Metode Pembayaran
            </h2>

            <div className="space-y-4 mb-6">
              {/* Credit Card */}
              <label className="flex items-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
                <input
                  type="radio"
                  name="payment"
                  value="credit_card"
                  checked={paymentMethod === 'credit_card'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                />
                <div className="ml-3 flex items-center">
                  <CreditCard className="h-6 w-6 text-gray-400 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      Kartu Kredit/Debit
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Visa, Mastercard, atau kartu lokal
                    </p>
                  </div>
                </div>
              </label>

              {/* E-Wallet */}
              <label className="flex items-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
                <input
                  type="radio"
                  name="payment"
                  value="ewallet"
                  checked={paymentMethod === 'ewallet'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                />
                <div className="ml-3 flex items-center">
                  <Wallet className="h-6 w-6 text-gray-400 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      E-Wallet
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      GoPay, OVO, Dana, ShopeePay
                    </p>
                  </div>
                </div>
              </label>

              {/* Bank Transfer */}
              <label className="flex items-center p-4 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700">
                <input
                  type="radio"
                  name="payment"
                  value="bank_transfer"
                  checked={paymentMethod === 'bank_transfer'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                  className="h-4 w-4 text-blue-600 focus:ring-blue-500"
                />
                <div className="ml-3 flex items-center">
                  <Building className="h-6 w-6 text-gray-400 mr-3" />
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">
                      Transfer Bank
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      BCA, Mandiri, BNI, BRI
                    </p>
                  </div>
                </div>
              </label>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg mb-6">
              <p className="text-sm text-blue-800 dark:text-blue-300">
                <strong>Keamanan Terjamin:</strong> Pembayaran Anda diproses melalui gateway
                pembayaran yang aman dan terenkripsi. Data kartu kredit tidak disimpan di server kami.
              </p>
            </div>

            <Button
              onClick={handlePayment}
              disabled={!paymentMethod}
              loading={isProcessing}
              className="w-full"
              size="lg"
            >
              {isProcessing ? 'Memproses Pembayaran...' : `Bayar Sekarang ${formatPrice(totalPrice)}`}
            </Button>
          </div>
        </div>

        {/* Success Modal */}
        <Modal
          isOpen={showSuccess}
          onClose={handleSuccessClose}
          title="Pembayaran Berhasil!"
        >
          <div className="text-center py-6">
            <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              Transaksi Berhasil
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              E-book Anda sudah tersedia di dashboard. Selamat membaca!
            </p>
            <Button onClick={handleSuccessClose} className="w-full">
              Lihat Koleksi Saya
            </Button>
          </div>
        </Modal>
      </div>
    </div>
  );
};