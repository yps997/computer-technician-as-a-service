'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { customerApi } from '@/lib/api';
import AdminLayout from '@/components/AdminLayout';
import { FaSearch, FaEdit, FaTrash, FaEye } from 'react-icons/fa';

export default function CustomersPage() {
  const [customers, setCustomers] = useState<any[]>([]);
  const [filteredCustomers, setFilteredCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<any>(null);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    fetchCustomers();
  }, []);

  useEffect(() => {
    if (searchQuery) {
      const filtered = customers.filter(
        (c) =>
          c.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.phone.includes(searchQuery) ||
          c.email?.toLowerCase().includes(searchQuery.toLowerCase())
      );
      setFilteredCustomers(filtered);
    } else {
      setFilteredCustomers(customers);
    }
  }, [searchQuery, customers]);

  const fetchCustomers = async () => {
    try {
      const response = await customerApi.getAll();
      if (response.data.success) {
        setCustomers(response.data.data);
        setFilteredCustomers(response.data.data);
      }
    } catch (error) {
      toast.error('שגיאה בטעינת לקוחות');
    } finally {
      setLoading(false);
    }
  };

  const handleStatusChange = async (id: number, newStatus: string) => {
    try {
      const response = await customerApi.update(id, { status: newStatus });
      if (response.data.success) {
        toast.success('הסטטוס עודכן בהצלחה');
        fetchCustomers();
      }
    } catch (error) {
      toast.error('שגיאה בעדכון סטטוס');
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('האם אתה בטוח שברצונך למחוק לקוח זה?')) return;

    try {
      const response = await customerApi.delete(id);
      if (response.data.success) {
        toast.success('הלקוח נמחק בהצלחה');
        fetchCustomers();
      }
    } catch (error) {
      toast.error('שגיאה במחיקת לקוח');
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
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">ניהול לקוחות</h1>
            <p className="text-gray-600 mt-2">כל הלקוחות והבקשות במערכת</p>
          </div>
        </div>

        {/* Search */}
        <div className="card">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                <FaSearch className="text-gray-400" />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input pr-10"
                placeholder="חפש לפי שם, טלפון או אימייל..."
              />
            </div>
          </div>
        </div>

        {/* Customers Table */}
        <div className="card">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>מס'</th>
                  <th>שם</th>
                  <th>טלפון</th>
                  <th>סוג מכשיר</th>
                  <th>דגם</th>
                  <th>סטטוס</th>
                  <th>הערכת מחיר</th>
                  <th>תאריך</th>
                  <th>פעולות</th>
                </tr>
              </thead>
              <tbody>
                {filteredCustomers.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="text-center py-8 text-gray-500">
                      אין לקוחות להצגה
                    </td>
                  </tr>
                ) : (
                  filteredCustomers.map((customer) => (
                    <tr key={customer.id}>
                      <td className="font-medium">#{customer.id}</td>
                      <td>{customer.full_name}</td>
                      <td>{customer.phone}</td>
                      <td>{customer.device_type}</td>
                      <td>{customer.model || '-'}</td>
                      <td>
                        <select
                          value={customer.status}
                          onChange={(e) => handleStatusChange(customer.id, e.target.value)}
                          className={`badge ${getStatusBadge(customer.status)} cursor-pointer`}
                        >
                          <option value="ממתין">ממתין</option>
                          <option value="בטיפול">בטיפול</option>
                          <option value="הסתיים">הסתיים</option>
                          <option value="בוטל">בוטל</option>
                        </select>
                      </td>
                      <td className="font-medium">
                        {customer.price_estimate ? `₪${customer.price_estimate}` : '-'}
                      </td>
                      <td className="text-gray-500">
                        {new Date(customer.created_at).toLocaleDateString('he-IL')}
                      </td>
                      <td>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setSelectedCustomer(customer);
                              setShowModal(true);
                            }}
                            className="text-blue-600 hover:text-blue-800"
                            title="צפה בפרטים"
                          >
                            <FaEye />
                          </button>
                          <button
                            onClick={() => handleDelete(customer.id)}
                            className="text-red-600 hover:text-red-800"
                            title="מחק"
                          >
                            <FaTrash />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal */}
      {showModal && selectedCustomer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-4">פרטי לקוח</h2>

              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-500">שם מלא</p>
                    <p className="font-medium">{selectedCustomer.full_name}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">טלפון</p>
                    <p className="font-medium">{selectedCustomer.phone}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">אימייל</p>
                    <p className="font-medium">{selectedCustomer.email || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">סוג מכשיר</p>
                    <p className="font-medium">{selectedCustomer.device_type}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">דגם</p>
                    <p className="font-medium">{selectedCustomer.model || '-'}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">סטטוס</p>
                    <span className={`badge ${getStatusBadge(selectedCustomer.status)}`}>
                      {selectedCustomer.status}
                    </span>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-500 mb-2">תיאור התקלה</p>
                  <p className="bg-gray-50 p-4 rounded-lg">{selectedCustomer.problem_description}</p>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => setShowModal(false)}
                  className="btn btn-secondary"
                >
                  סגור
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
