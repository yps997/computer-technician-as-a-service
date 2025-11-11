'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaTools, FaHome, FaSearch, FaUser } from 'react-icons/fa';

export default function Navbar() {
  const pathname = usePathname();

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="bg-white shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary-600">
            <FaTools className="text-2xl" />
            <span>מעבדת תיקונים</span>
          </Link>

          <div className="flex gap-6">
            <Link
              href="/"
              className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${
                isActive('/') ? 'text-primary-600 bg-primary-50' : 'text-gray-700 hover:text-primary-600'
              }`}
            >
              <FaHome />
              <span>בית</span>
            </Link>

            <Link
              href="/track"
              className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${
                isActive('/track') ? 'text-primary-600 bg-primary-50' : 'text-gray-700 hover:text-primary-600'
              }`}
            >
              <FaSearch />
              <span>מעקב תיקון</span>
            </Link>

            <Link
              href="/admin/login"
              className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${
                pathname.startsWith('/admin') ? 'text-primary-600 bg-primary-50' : 'text-gray-700 hover:text-primary-600'
              }`}
            >
              <FaUser />
              <span>כניסת מנהלים</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
