'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { customerApi, repairOrderApi } from '@/lib/api';
import AdminLayout from '@/components/AdminLayout';
import { FaUsers, FaClipboardList, FaDollarSign, FaCheckCircle } from 'react-icons/fa';

export default function DashboardPage() {
  const [stats, setStats] = useState<any>(null);
  const [recentOrders, setRecentOrders] = useState<any[]>([]);
  const [dailyReport, setDailyReport] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, ordersRes, reportRes] = await Promise.all([
        customerApi.getStats(),
        repairOrderApi.getRecent(5),
        repairOrderApi.getDailyReport(),
      ]);

      if (statsRes.data.success) {
        setStats(statsRes.data.data);
      }

      if (ordersRes.data.success) {
        setRecentOrders(ordersRes.data.data);
      }

      if (reportRes.data.success) {
        setDailyReport(reportRes.data.data);
      }
    } catch (error: any) {
      toast.error('שגיאה בטעינת נתונים');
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

  if (loading) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">טוען...</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">לוח בקרה</h1>
          <p className="text-gray-600 mt-2">סקירה כללית של מצב המעבדה</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="card hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">סה"כ לקוחות</p>
                <p className="text-3xl font-bold text-gray-800">
                  {stats?.total_customers || 0}
                </p>
              </div>
              <div className="bg-blue-100 p-4 rounded-full">
                <FaUsers className="text-3xl text-blue-600" />
              </div>
            </div>
          </div>

          <div className="card hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">ממתינים לטיפול</p>
                <p className="text-3xl font-bold text-yellow-600">
                  {stats?.status_counts?.['ממתין'] || 0}
                </p>
              </div>
              <div className="bg-yellow-100 p-4 rounded-full">
                <FaClipboardList className="text-3xl text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="card hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">בטיפול</p>
                <p className="text-3xl font-bold text-blue-600">
                  {stats?.status_counts?.['בטיפול'] || 0}
                </p>
              </div>
              <div className="bg-blue-100 p-4 rounded-full">
                <FaCheckCircle className="text-3xl text-blue-600" />
              </div>
            </div>
          </div>

          <div className="card hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 mb-1">הושלמו</p>
                <p className="text-3xl font-bold text-green-600">
                  {stats?.status_counts?.['הסתיים'] || 0}
                </p>
              </div>
              <div className="bg-green-100 p-4 rounded-full">
                <FaCheckCircle className="text-3xl text-green-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Daily Report */}
        {dailyReport && (
          <div className="card">
            <h2 className="text-xl font-bold text-gray-800 mb-4">דוח יומי</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-gray-500 mb-1">הזמנות היום</p>
                <p className="text-2xl font-bold text-primary-600">
                  {dailyReport.total_orders}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">הזמנות ששולמו</p>
                <p className="text-2xl font-bold text-green-600">
                  {dailyReport.paid_orders}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-1">הכנסות היום</p>
                <p className="text-2xl font-bold text-primary-600">
                  ₪{dailyReport.total_income.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Recent Orders */}
        <div className="card">
          <h2 className="text-xl font-bold text-gray-800 mb-4">הזמנות אחרונות</h2>

          {recentOrders.length === 0 ? (
            <p className="text-gray-500 text-center py-8">אין הזמנות להצגה</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="table">
                <thead>
                  <tr>
                    <th>מס' הזמנה</th>
                    <th>לקוח</th>
                    <th>טלפון</th>
                    <th>סטטוס</th>
                    <th>תשלום</th>
                    <th>מחיר</th>
                    <th>תאריך</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => (
                    <tr key={order.id}>
                      <td className="font-medium">#{order.id}</td>
                      <td>{order.customer?.full_name}</td>
                      <td>{order.customer?.phone}</td>
                      <td>
                        <span className={`badge ${getStatusBadge(order.customer?.status)}`}>
                          {order.customer?.status}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${order.payment_status === 'שולם' ? 'badge-paid' : 'badge-unpaid'}`}>
                          {order.payment_status}
                        </span>
                      </td>
                      <td className="font-medium">
                        {order.final_price ? `₪${order.final_price}` : '-'}
                      </td>
                      <td className="text-gray-500">
                        {new Date(order.created_at).toLocaleDateString('he-IL')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
