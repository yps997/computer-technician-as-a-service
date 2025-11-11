'use client';

import Link from 'next/link';
import { FaWrench, FaSearch, FaClipboardList, FaPhoneAlt } from 'react-icons/fa';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-l from-primary-600 to-primary-800 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              ברוכים הבאים למעבדת התיקונים שלנו
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              תיקוני טלפונים ומחשבים מקצועיים ומהירים
            </p>
            <Link
              href="/new-repair"
              className="btn btn-primary bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-3 inline-block"
            >
              פתח בקשת תיקון חדשה
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-800">
              השירותים שלנו
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="card text-center hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">
                  <div className="bg-primary-100 p-4 rounded-full">
                    <FaWrench className="text-4xl text-primary-600" />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3">תיקונים מקצועיים</h3>
                <p className="text-gray-600">
                  טכנאים מנוסים לכל סוגי התיקונים
                </p>
              </div>

              <div className="card text-center hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">
                  <div className="bg-primary-100 p-4 rounded-full">
                    <FaSearch className="text-4xl text-primary-600" />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3">מעקב בזמן אמת</h3>
                <p className="text-gray-600">
                  עקוב אחר סטטוס התיקון בכל רגע
                </p>
              </div>

              <div className="card text-center hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">
                  <div className="bg-primary-100 p-4 rounded-full">
                    <FaClipboardList className="text-4xl text-primary-600" />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3">ניהול מסודר</h3>
                <p className="text-gray-600">
                  מערכת ניהול מתקדמת לכל הבקשות
                </p>
              </div>

              <div className="card text-center hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">
                  <div className="bg-primary-100 p-4 rounded-full">
                    <FaPhoneAlt className="text-4xl text-primary-600" />
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-3">שירות לקוחות</h3>
                <p className="text-gray-600">
                  תמיכה מלאה בכל שלבי התיקון
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16">
          <div className="container mx-auto px-4">
            <div className="bg-primary-600 rounded-2xl p-12 text-center text-white">
              <h2 className="text-3xl font-bold mb-4">
                יש לך מכשיר שצריך תיקון?
              </h2>
              <p className="text-xl mb-8 text-primary-100">
                פתח בקשת תיקון עכשיו ונחזור אליך בהקדם
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/new-repair"
                  className="btn bg-white text-primary-600 hover:bg-gray-100 text-lg px-8 py-3"
                >
                  פתח בקשה חדשה
                </Link>
                <Link
                  href="/track"
                  className="btn bg-primary-700 hover:bg-primary-800 text-white text-lg px-8 py-3"
                >
                  עקוב אחר תיקון קיים
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
