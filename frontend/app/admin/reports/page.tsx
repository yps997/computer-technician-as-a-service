'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { repairOrderApi, customerApi } from '@/lib/api';
import AdminLayout from '@/components/AdminLayout';
import { FaCalendar, FaDollarSign, FaClipboardList, FaCheckCircle } from 'react-icons/fa';

export default function ReportsPage() {
  const [dailyReport, setDailyReport] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, [selectedDate]);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [reportRes, statsRes] = await Promise.all([
        repairOrderApi.getDailyReport(selectedDate),
        customerApi.getStats(),
      ]);

      if (reportRes.data.success) {
        setDailyReport(reportRes.data.data);
      }

      if (statsRes.data.success) {
        setStats(statsRes.data.data);
      }
    } catch (error) {
      toast.error('שגיאה בטעינת דוחות');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">דוחות ונתונים</h1>
          <p className="text-gray-600 mt-2">סקירה מפורטת של פעילות המעבדה</p>
        </div>

        {/* Date Selector */}
        <div className="card">
          <div className="flex items-center gap-4">
            <label className="text-sm font-medium text-gray-700">בחר תאריך:</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="input max-w-xs"
            />
          </div>
        </div>

        {/* Daily Report */}
        {dailyReport && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-4">
              דוח יומי - {new Date(selectedDate).toLocaleDateString('he-IL')}
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="card hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">הזמנות ביום</p>
                    <p className="text-3xl font-bold text-primary-600">
                      {dailyReport.total_orders}
                    </p>
                  </div>
                  <div className="bg-primary-100 p-4 rounded-full">
                    <FaClipboardList className="text-3xl text-primary-600" />
                  </div>
                </div>
              </div>

              <div className="card hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">הזמנות ששולמו</p>
                    <p className="text-3xl font-bold text-green-600">
                      {dailyReport.paid_orders}
                    </p>
                  </div>
                  <div className="bg-green-100 p-4 rounded-full">
                    <FaCheckCircle className="text-3xl text-green-600" />
                  </div>
                </div>
              </div>

              <div className="card hover:shadow-lg transition-shadow">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-500 mb-1">הכנסות יומיות</p>
                    <p className="text-3xl font-bold text-green-600">
                      ₪{dailyReport.total_income.toFixed(2)}
                    </p>
                  </div>
                  <div className="bg-green-100 p-4 rounded-full">
                    <FaDollarSign className="text-3xl text-green-600" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Overall Statistics */}
        {stats && (
          <div>
            <h2 className="text-xl font-bold text-gray-800 mb-4">סטטיסטיקות כלליות</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="card">
                <p className="text-sm text-gray-500 mb-2">סה"כ לקוחות</p>
                <p className="text-2xl font-bold text-primary-600">{stats.total_customers}</p>
              </div>

              <div className="card">
                <p className="text-sm text-gray-500 mb-2">ממתינים לטיפול</p>
                <p className="text-2xl font-bold text-yellow-600">
                  {stats.status_counts?.['ממתין'] || 0}
                </p>
              </div>

              <div className="card">
                <p className="text-sm text-gray-500 mb-2">בטיפול</p>
                <p className="text-2xl font-bold text-blue-600">
                  {stats.status_counts?.['בטיפול'] || 0}
                </p>
              </div>

              <div className="card">
                <p className="text-sm text-gray-500 mb-2">הושלמו</p>
                <p className="text-2xl font-bold text-green-600">
                  {stats.status_counts?.['הסתיים'] || 0}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Status Distribution Chart */}
        {stats && stats.status_counts && (
          <div className="card">
            <h3 className="text-lg font-bold text-gray-800 mb-4">התפלגות לפי סטטוס</h3>

            <div className="space-y-3">
              {Object.entries(stats.status_counts).map(([status, count]: [string, any]) => {
                const total = stats.total_customers;
                const percentage = total > 0 ? (count / total) * 100 : 0;
                const colors: any = {
                  'ממתין': 'bg-yellow-500',
                  'בטיפול': 'bg-blue-500',
                  'הסתיים': 'bg-green-500',
                  'בוטל': 'bg-red-500',
                };

                return (
                  <div key={status}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium">{status}</span>
                      <span className="text-gray-600">
                        {count} ({percentage.toFixed(1)}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div
                        className={`${colors[status] || 'bg-gray-500'} h-2.5 rounded-full transition-all`}
                        style={{ width: `${percentage}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
