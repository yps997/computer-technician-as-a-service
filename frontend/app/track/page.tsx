'use client';

import { useState } from 'react';
import toast from 'react-hot-toast';
import { customerApi, repairOrderApi } from '@/lib/api';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { FaSearch, FaPhone, FaMobileAlt, FaLaptop, FaCalendar, FaDollarSign } from 'react-icons/fa';

export default function TrackPage() {
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [customer, setCustomer] = useState<any>(null);
  const [orders, setOrders] = useState<any[]>([]);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setCustomer(null);
    setOrders([]);

    try {
      const response = await customerApi.track(phone);
      if (response.data.success) {
        setCustomer(response.data.data);

        // Get repair orders for this customer
        try {
          const ordersResponse = await repairOrderApi.getByCustomerId(response.data.data.id);
          if (ordersResponse.data.success) {
            setOrders(ordersResponse.data.data);
          }
        } catch (err) {
          // Orders might not exist yet
        }
      }
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'לא נמצאה הזמנה עם מספר טלפון זה');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status: string) => {
    const badges: any = {
      'ממתין': 'badge-waiting',
      'בטיפול': 'badge-in-progress',
      'הסתיים': 'badge-completed',
      'בוטל': 'badge-cancelled',
    };
    return badges[status] || 'badge-waiting';
  };

  const getPaymentBadge = (status: string) => {
    return status === 'שולם' ? 'badge-paid' : 'badge-unpaid';
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="card mb-8">
              <h1 className="text-3xl font-bold mb-6 text-center text-gray-800">
                מעקב אחר תיקון
              </h1>

              <form onSubmit={handleSearch} className="max-w-md mx-auto">
                <div className="flex gap-2">
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="input flex-1"
                    placeholder="הזן מספר טלפון"
                  />
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                  >
                    <FaSearch />
                    {loading ? 'מחפש...' : 'חפש'}
                  </button>
                </div>
              </form>
            </div>

            {customer && (
              <div className="space-y-6">
                {/* Customer Info Card */}
                <div className="card">
                  <h2 className="text-2xl font-bold mb-4 text-gray-800">פרטי הלקוח</h2>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-primary-100 p-3 rounded-lg">
                        <FaPhone className="text-primary-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">שם</p>
                        <p className="font-medium">{customer.full_name}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="bg-primary-100 p-3 rounded-lg">
                        <FaMobileAlt className="text-primary-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">טלפון</p>
                        <p className="font-medium">{customer.phone}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="bg-primary-100 p-3 rounded-lg">
                        <FaLaptop className="text-primary-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">סוג מכשיר</p>
                        <p className="font-medium">{customer.device_type}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="bg-primary-100 p-3 rounded-lg">
                        <FaCalendar className="text-primary-600" />
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">תאריך פתיחה</p>
                        <p className="font-medium">
                          {new Date(customer.created_at).toLocaleDateString('he-IL')}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-6 border-t">
                    <p className="text-sm text-gray-500 mb-2">תיאור התקלה</p>
                    <p className="text-gray-800">{customer.problem_description}</p>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">סטטוס</p>
                      <span className={`badge ${getStatusBadge(customer.status)} mt-1`}>
                        {customer.status}
                      </span>
                    </div>
                    {customer.price_estimate && (
                      <div className="text-left">
                        <p className="text-sm text-gray-500">הערכת מחיר</p>
                        <p className="text-2xl font-bold text-primary-600">
                          ₪{customer.price_estimate}
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Repair Orders */}
                {orders.length > 0 && (
                  <div className="card">
                    <h2 className="text-2xl font-bold mb-4 text-gray-800">היסטוריית תיקונים</h2>

                    <div className="space-y-4">
                      {orders.map((order) => (
                        <div
                          key={order.id}
                          className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
                        >
                          <div className="flex justify-between items-start mb-3">
                            <div>
                              <p className="font-medium text-gray-800">הזמנה #{order.id}</p>
                              <p className="text-sm text-gray-500">
                                {new Date(order.created_at).toLocaleDateString('he-IL')}
                              </p>
                            </div>
                            <span className={`badge ${getPaymentBadge(order.payment_status)}`}>
                              {order.payment_status}
                            </span>
                          </div>

                          {order.technician_name && (
                            <p className="text-sm text-gray-600 mb-2">
                              טכנאי: {order.technician_name}
                            </p>
                          )}

                          {order.work_description && (
                            <p className="text-sm text-gray-700 mb-2">
                              {order.work_description}
                            </p>
                          )}

                          {order.parts_used && (
                            <p className="text-sm text-gray-600 mb-2">
                              חלקים: {order.parts_used}
                            </p>
                          )}

                          {order.final_price && (
                            <div className="mt-3 pt-3 border-t flex justify-between items-center">
                              <span className="text-sm text-gray-600">מחיר סופי:</span>
                              <span className="text-lg font-bold text-primary-600">
                                ₪{order.final_price}
                              </span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
