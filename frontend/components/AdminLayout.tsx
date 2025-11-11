'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { getUser, logout } from '@/lib/auth';
import { FaHome, FaUsers, FaClipboardList, FaChartBar, FaSignOutAlt, FaTools } from 'react-icons/fa';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const currentUser = getUser();
    if (!currentUser) {
      router.push('/admin/login');
    } else {
      setUser(currentUser);
    }
  }, [router]);

  const handleLogout = () => {
    if (confirm('האם אתה בטוח שברצונך להתנתק?')) {
      logout();
    }
  };

  const isActive = (path: string) => pathname === path;

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <aside className="fixed top-0 right-0 h-full w-64 bg-gray-800 text-white">
        <div className="p-6">
          <Link href="/admin/dashboard" className="flex items-center gap-2 text-xl font-bold mb-8">
            <FaTools className="text-2xl" />
            <span>פאנל ניהול</span>
          </Link>

          <div className="mb-6 pb-6 border-b border-gray-700">
            <p className="text-sm text-gray-400">מחובר כ:</p>
            <p className="font-medium">{user.username}</p>
            <p className="text-xs text-gray-400">{user.role === 'manager' ? 'מנהל' : 'טכנאי'}</p>
          </div>

          <nav className="space-y-2">
            <Link
              href="/admin/dashboard"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive('/admin/dashboard')
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-300 hover:bg-gray-700'
              }`}
            >
              <FaHome />
              <span>לוח בקרה</span>
            </Link>

            <Link
              href="/admin/customers"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive('/admin/customers')
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-300 hover:bg-gray-700'
              }`}
            >
              <FaUsers />
              <span>לקוחות</span>
            </Link>

            <Link
              href="/admin/orders"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive('/admin/orders')
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-300 hover:bg-gray-700'
              }`}
            >
              <FaClipboardList />
              <span>הזמנות תיקון</span>
            </Link>

            <Link
              href="/admin/reports"
              className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive('/admin/reports')
                  ? 'bg-primary-600 text-white'
                  : 'text-gray-300 hover:bg-gray-700'
              }`}
            >
              <FaChartBar />
              <span>דוחות</span>
            </Link>

            <button
              onClick={handleLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-700 transition-colors"
            >
              <FaSignOutAlt />
              <span>התנתק</span>
            </button>
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <div className="mr-64">
        <main className="p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
