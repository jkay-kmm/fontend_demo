import React, { useState } from 'react';
import { Search, Eye, Mail, Phone, MapPin, Calendar, ShoppingBag } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

const AdminCustomers = () => {
  const [searchTerm, setSearchTerm] = useState('');

  // Mock customers data
  const customers = [
    {
      id: 1,
      name: 'Nguyễn Văn A',
      email: 'nguyenvana@email.com',
      phone: '0912345678',
      address: '123 Đường ABC, Quận 1, TP.HCM',
      totalOrders: 12,
      totalSpent: 3450000,
      joinDate: '2025-10-15',
      lastOrder: '2026-02-10',
      status: 'active'
    },
    {
      id: 2,
      name: 'Trần Thị B',
      email: 'tranthib@email.com',
      phone: '0987654321',
      address: '456 Đường XYZ, Quận 3, Hà Nội',
      totalOrders: 8,
      totalSpent: 2180000,
      joinDate: '2025-11-20',
      lastOrder: '2026-02-08',
      status: 'active'
    },
    {
      id: 3,
      name: 'Lê Văn C',
      email: 'levanc@email.com',
      phone: '0909123456',
      address: '789 Đường DEF, Quận Tân Bình, TP.HCM',
      totalOrders: 5,
      totalSpent: 1250000,
      joinDate: '2026-01-05',
      lastOrder: '2026-02-05',
      status: 'active'
    },
    {
      id: 4,
      name: 'Phạm Thị D',
      email: 'phamthid@email.com',
      phone: '0938888888',
      address: '321 Đường GHI, Quận 10, TP.HCM',
      totalOrders: 3,
      totalSpent: 890000,
      joinDate: '2026-01-20',
      lastOrder: '2026-01-28',
      status: 'inactive'
    },
  ];

  const filteredCustomers = customers.filter(customer =>
    customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    customer.phone.includes(searchTerm)
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Quản lý Khách hàng</h2>
          <p className="text-gray-600 mt-1">Tổng cộng {customers.length} khách hàng</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card padding="lg">
          <p className="text-sm font-medium text-gray-600 mb-2">Tổng khách hàng</p>
          <p className="text-3xl font-bold text-gray-900">{customers.length}</p>
        </Card>
        <Card padding="lg">
          <p className="text-sm font-medium text-gray-600 mb-2">Khách hàng active</p>
          <p className="text-3xl font-bold text-green-600">
            {customers.filter(c => c.status === 'active').length}
          </p>
        </Card>
        <Card padding="lg">
          <p className="text-sm font-medium text-gray-600 mb-2">Tổng doanh thu</p>
          <p className="text-3xl font-bold text-primary-600">
            {customers.reduce((sum, c) => sum + c.totalSpent, 0).toLocaleString('vi-VN')}đ
          </p>
        </Card>
      </div>

      {/* Search */}
      <Card padding="lg">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Tìm kiếm theo tên, email hoặc số điện thoại..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
          />
        </div>
      </Card>

      {/* Customers Table */}
      <Card padding="none">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Khách hàng</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Liên hệ</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Đơn hàng</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Tổng chi tiêu</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Ngày tham gia</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">#{customer.id}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-semibold mr-3">
                        {customer.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{customer.name}</p>
                        <p className="text-xs text-gray-500">{customer.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-600">
                    {customer.phone}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 text-right">
                    {customer.totalOrders}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900 text-right">
                    {customer.totalSpent.toLocaleString('vi-VN')}đ
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 text-center">
                    {new Date(customer.joinDate).toLocaleDateString('vi-VN')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      customer.status === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {customer.status === 'active' ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredCustomers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">Không tìm thấy khách hàng nào</p>
          </div>
        )}
      </Card>
    </div>
  );
};

export default AdminCustomers;