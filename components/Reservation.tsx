import React, { useState } from 'react';
import { Button } from './Button';

export const Reservation: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    people: '2',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    alert(`Thank you, ${formData.name}. We have received your request for ${formData.date}.`);
    setFormData({
      name: '',
      email: '',
      phone: '',
      date: '',
      people: '2',
      message: ''
    });
  };

  const inputClasses = "w-full bg-transparent border-b border-coffee-light py-3 px-2 text-coffee-dark placeholder-coffee-light/70 focus:outline-none focus:border-coffee-dark transition-colors font-sans";

  return (
    <section id="reservation" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-cream -skew-x-12 transform translate-x-1/2 -z-0"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row gap-16">
          
          <div className="w-full md:w-1/3">
            <span className="font-sans text-xs tracking-[0.2em] text-coffee-medium uppercase block mb-3">Book a Table</span>
            <h2 className="font-serif text-4xl md:text-5xl text-coffee-dark mb-8">Reservation &<br/>Contact</h2>
            <p className="text-coffee-medium font-sans leading-loose mb-8">
              ご予約やお問い合わせはこちらのフォームより承っております。<br/>
              特別な日のお祝いや、貸切のご相談もお気軽にご連絡ください。
            </p>
            <div className="font-sans text-sm text-coffee-dark space-y-2">
              <p>電話でのご予約:</p>
              <p className="text-xl font-serif">03-1234-5678</p>
            </div>
          </div>

          <div className="w-full md:w-2/3 bg-white/50 backdrop-blur-sm p-2 md:p-8">
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label htmlFor="name" className="block text-xs uppercase tracking-wider text-coffee-medium mb-1">Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className={inputClasses}
                    placeholder="お名前"
                  />
                </div>
                <div>
                  <label htmlFor="phone" className="block text-xs uppercase tracking-wider text-coffee-medium mb-1">Phone</label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className={inputClasses}
                    placeholder="電話番号"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-xs uppercase tracking-wider text-coffee-medium mb-1">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className={inputClasses}
                  placeholder="メールアドレス"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <label htmlFor="date" className="block text-xs uppercase tracking-wider text-coffee-medium mb-1">Date & Time</label>
                  <input
                    type="datetime-local"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label htmlFor="people" className="block text-xs uppercase tracking-wider text-coffee-medium mb-1">Guests</label>
                  <select
                    id="people"
                    name="people"
                    value={formData.people}
                    onChange={handleChange}
                    className={inputClasses}
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                      <option key={num} value={num}>{num}名様</option>
                    ))}
                    <option value="9+">9名様以上</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-xs uppercase tracking-wider text-coffee-medium mb-1">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={4}
                  className={inputClasses}
                  placeholder="ご要望やお問い合わせ内容をご記入ください"
                ></textarea>
              </div>

              <div className="text-right pt-4">
                <Button type="submit" variant="primary">
                  Send Request
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};