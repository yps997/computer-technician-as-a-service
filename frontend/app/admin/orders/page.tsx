'use client';

import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { repairOrderApi, customerApi } from '@/lib/api';
import AdminLayout from '@/components/AdminLayout';
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa';

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [customers, setCustomers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingOrder, setEditingOrder] = useState<any>(null);
  const [formData, setFormData] = useState({
    customer_id: '',
    technician_name: '',
    parts_used: '',
    work_description: '',
    final_price: '',
    payment_status: 'לא שולם',
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [ordersRes, customersRes] = await Promise.all([
        repairOrderApi.getAll(),
        customerApi.getAll(),
      ]);

      if (ordersRes.data.success) {
        setOrders(ordersRes.data.data);
      }

      if (customersRes.data.success) {
        setCustomers(customersRes.data.data);
      }
    } catch (error) {
      toast.error('שגיאה בטעינת נתונים');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const data = {
        ...formData,
        customer_id: parseInt(formData.customer_id),
        final_price: formData.final_price ? parseFloat(formData.final_price) : null,
      };

      if (editingOrder) {
        const response = await repairOrderApi.update(editingOrder.id, data);
        if (response.data.success) {
          toast.success('ההזמנה עודכנה בהצלחה');
        }
      } else {
        const response = await repairOrderApi.create(data);
        if (response.data.success) {
          toast.success('ההזמנה נוצרה בהצלחה');
        }
      }

      setShowModal(false);
      setEditingOrder(null);
      resetForm();
      fetchData();
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'שגיאה בשמירת הזמנה');
    }
  };

  const handleEdit = (order: any) => {
    setEditingOrder(order);
    setFormData({
      customer_id: order.customer_id.toString(),
      technician_name: order.technician_name || '',
      parts_used: order.parts_used || '',
      work_description: order.work_description || '',
      final_price: order.final_price?.toString() || '',
      payment_status: order.payment_status,
    });
    setShowModal(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('האם אתה בטוח שברצונך למחוק הזמנה זו?')) return;

    try {
      const response = await repairOrderApi.delete(id);
      if (response.data.success) {
        toast.success('ההזמנה נמחקה בהצלחה');
        fetchData();
      }
    } catch (error) {
      toast.error('שגיאה במחיקת הזמנה');
    }
  };

  const resetForm = () => {
    setFormData({
      customer_id: '',
      technician_name: '',
      parts_used: '',
      work_description: '',
      final_price: '',
      payment_status: 'לא שולם',
    });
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
            <h1 className="text-3xl font-bold text-gray-800">ניהול הזמנות</h1>
            <p className="text-gray-600 mt-2">כל הזמנות התיקון במערכת</p>
          </div>
          <button
            onClick={() => {
              setEditingOrder(null);
              resetForm();
              setShowModal(true);
            }}
            className="btn btn-primary flex items-center gap-2"
          >
            <FaPlus />
            <span>הוסף הזמנה</span>
          </button>
        </div>

        {/* Orders Table */}
        <div className="card">
          <div className="overflow-x-auto">
            <table className="table">
              <thead>
                <tr>
                  <th>מס'</th>
                  <th>לקוח</th>
                  <th>טכנאי</th>
                  <th>תיאור עבודה</th>
                  <th>חלקים</th>
                  <th>מחיר</th>
                  <th>תשלום</th>
                  <th>תאריך</th>
                  <th>פעולות</th>
                </tr>
              </thead>
              <tbody>
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="text-center py-8 text-gray-500">
                      אין הזמנות להצגה
                    </td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order.id}>
                      <td className="font-medium">#{order.id}</td>
                      <td>{order.customer?.full_name}</td>
                      <td>{order.technician_name || '-'}</td>
                      <td className="max-w-xs truncate">{order.work_description || '-'}</td>
                      <td className="max-w-xs truncate">{order.parts_used || '-'}</td>
                      <td className="font-medium">
                        {order.final_price ? `₪${order.final_price}` : '-'}
                      </td>
                      <td>
                        <span
                          className={`badge ${
                            order.payment_status === 'שולם' ? 'badge-paid' : 'badge-unpaid'
                          }`}
                        >
                          {order.payment_status}
                        </span>
                      </td>
                      <td className="text-gray-500">
                        {new Date(order.created_at).toLocaleDateString('he-IL')}
                      </td>
                      <td>
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(order)}
                            className="text-blue-600 hover:text-blue-800"
                            title="ערוך"
                          >
                            <FaEdit />
                          </button>
                          <button
                            onClick={() => handleDelete(order.id)}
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
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-2xl font-bold mb-4">
                {editingOrder ? 'עריכת הזמנה' : 'הוספת הזמנה חדשה'}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    לקוח <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.customer_id}
                    onChange={(e) => setFormData({ ...formData, customer_id: e.target.value })}
                    required
                    className="input"
                  >
                    <option value="">בחר לקוח</option>
                    {customers.map((customer) => (
                      <option key={customer.id} value={customer.id}>
                        {customer.full_name} - {customer.phone}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">שם טכנאי</label>
                  <input
                    type="text"
                    value={formData.technician_name}
                    onChange={(e) => setFormData({ ...formData, technician_name: e.target.value })}
                    className="input"
                    placeholder="הזן שם טכנאי"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">תיאור עבודה</label>
                  <textarea
                    value={formData.work_description}
                    onChange={(e) => setFormData({ ...formData, work_description: e.target.value })}
                    rows={3}
                    className="input resize-none"
                    placeholder="תאר את העבודה שבוצעה..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">חלקים ששימשו</label>
                  <textarea
                    value={formData.parts_used}
                    onChange={(e) => setFormData({ ...formData, parts_used: e.target.value })}
                    rows={2}
                    className="input resize-none"
                    placeholder="רשום חלקים..."
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">מחיר סופי</label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.final_price}
                    onChange={(e) => setFormData({ ...formData, final_price: e.target.value })}
                    className="input"
                    placeholder="0.00"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">סטטוס תשלום</label>
                  <select
                    value={formData.payment_status}
                    onChange={(e) => setFormData({ ...formData, payment_status: e.target.value })}
                    className="input"
                  >
                    <option value="לא שולם">לא שולם</option>
                    <option value="שולם">שולם</option>
                  </select>
                </div>

                <div className="flex gap-2 pt-4">
                  <button type="submit" className="btn btn-primary flex-1">
                    {editingOrder ? 'עדכן' : 'צור הזמנה'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setShowModal(false);
                      setEditingOrder(null);
                      resetForm();
                    }}
                    className="btn btn-secondary"
                  >
                    ביטול
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </AdminLayout>
  );
}
