import React, { useState } from 'react';
import { Gift, Mail, CreditCard, User } from 'lucide-react';

interface GiftCardFormData {
  amount: string;
  recipientName: string;
  recipientEmail: string;
  senderName: string;
  senderEmail: string;
  message: string;
  deliveryDate: string;
}

const predefinedAmounts = ['50', '100', '150', '200', '250', '300'];

export const GiftCardPage: React.FC = () => {
  const [formData, setFormData] = useState<GiftCardFormData>({
    amount: '',
    recipientName: '',
    recipientEmail: '',
    senderName: '',
    senderEmail: '',
    message: '',
    deliveryDate: ''
  });

  const [customAmount, setCustomAmount] = useState('');
  const [isCustomAmount, setIsCustomAmount] = useState(false);

  const handleAmountSelect = (amount: string) => {
    setFormData(prev => ({ ...prev, amount }));
    setIsCustomAmount(false);
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    setCustomAmount(value);
    setFormData(prev => ({ ...prev, amount: value }));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Gift card form submitted:', formData);
  };

  return (
    <main className="pt-24">
      <section className="section">
        <div className="container">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-serif mb-4">Gift Cards</h1>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Give the gift of luxury and relaxation. Our digital gift cards are perfect for any occasion
                and can be used for any service at Luxe Salon.
              </p>
            </div>

            <div className="bg-white rounded-xl shadow-soft overflow-hidden">
              <div className="p-6 md:p-8">
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Gift Card Amount Selection */}
                  <div>
                    <h2 className="text-xl font-medium mb-4 flex items-center">
                      <Gift className="w-5 h-5 mr-2 text-primary-600" />
                      Select Gift Card Amount
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                      {predefinedAmounts.map(amount => (
                        <button
                          key={amount}
                          type="button"
                          onClick={() => handleAmountSelect(amount)}
                          className={`p-4 border rounded-lg text-center transition-all ${
                            formData.amount === amount && !isCustomAmount
                              ? 'border-primary-600 bg-primary-50 text-primary-700'
                              : 'border-gray-200 hover:border-primary-300'
                          }`}
                        >
                          ${amount}
                        </button>
                      ))}
                    </div>
                    <div className="flex items-center">
                      <input
                        type="text"
                        placeholder="Enter custom amount"
                        value={customAmount}
                        onChange={handleCustomAmountChange}
                        onFocus={() => setIsCustomAmount(true)}
                        className="w-full max-w-[200px] px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      />
                      {customAmount && <span className="ml-2 text-gray-600">USD</span>}
                    </div>
                  </div>

                  {/* Recipient Information */}
                  <div>
                    <h2 className="text-xl font-medium mb-4 flex items-center">
                      <Mail className="w-5 h-5 mr-2 text-primary-600" />
                      Recipient Information
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Recipient's Name
                        </label>
                        <input
                          type="text"
                          name="recipientName"
                          value={formData.recipientName}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Recipient's Email
                        </label>
                        <input
                          type="email"
                          name="recipientEmail"
                          value={formData.recipientEmail}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Sender Information */}
                  <div>
                    <h2 className="text-xl font-medium mb-4 flex items-center">
                      <User className="w-5 h-5 mr-2 text-primary-600" />
                      Your Information
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Your Name
                        </label>
                        <input
                          type="text"
                          name="senderName"
                          value={formData.senderName}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Your Email
                        </label>
                        <input
                          type="email"
                          name="senderEmail"
                          value={formData.senderEmail}
                          onChange={handleChange}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  {/* Personal Message */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Personal Message (Optional)
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="Add a personal message to your gift card..."
                    ></textarea>
                  </div>

                  {/* Delivery Date */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Delivery Date
                    </label>
                    <input
                      type="date"
                      name="deliveryDate"
                      value={formData.deliveryDate}
                      onChange={handleChange}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full max-w-[200px] px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-end">
                    <button
                      type="submit"
                      className="btn btn-primary"
                      disabled={!formData.amount || !formData.recipientName || !formData.recipientEmail || !formData.senderName || !formData.senderEmail}
                    >
                      <CreditCard className="w-5 h-5 mr-2" />
                      Purchase Gift Card
                    </button>
                  </div>
                </form>
              </div>
            </div>

            {/* Additional Information */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <h3 className="font-medium mb-2">Instant Delivery</h3>
                <p className="text-gray-600">Gift cards are delivered instantly via email</p>
              </div>
              <div className="text-center">
                <h3 className="font-medium mb-2">Never Expires</h3>
                <p className="text-gray-600">Our gift cards have no expiration date</p>
              </div>
              <div className="text-center">
                <h3 className="font-medium mb-2">Easy to Redeem</h3>
                <p className="text-gray-600">Can be used for any service at our salon</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};