import React from 'react';
import { TrendingUp, ShoppingBag, Users, DollarSign } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Card from '../../components/common/Card';

const AdminDashboard = () => {
  // Mock data for statistics
  const stats = [
    {
      id: 1,
      name: 'Doanh thu tháng này',
      value: '₫125,450,000',
      change: '+12.5%',
      changeType: 'increase',
      icon: DollarSign,
      bgColor: 'bg-green-500',
      textColor: 'text-green-600'
    },
    {
      id: 2,
      name: 'Đơn hàng mới',
      value: '234',
      change: '+8.2%',
      changeType: 'increase',
      icon: ShoppingBag,
      bgColor: 'bg-blue-500',
      textColor: 'text-blue-600'
    },
    {
      id: 3,
      name: 'User mới',
      value: '156',
      change: '+15.3%',
      changeType: 'increase',
      icon: Users,
      bgColor: 'bg-purple-500',
      textColor: 'text-purple-600'
    },
    {
      id: 4,
      name: 'Tổng sản phẩm',
      value: '1,248',
      change: '+3',
      changeType: 'increase',
      icon: TrendingUp,
      bgColor: 'bg-orange-500',
      textColor: 'text-orange-600'
    }
  ];

  // Mock data for revenue chart
  const revenueData = [
    { month: 'T1', revenue: 45000000, orders: 120 },
    { month: 'T2', revenue: 52000000, orders: 145 },
    { month: 'T3', revenue: 48000000, orders: 132 },
    { month: 'T4', revenue: 61000000, orders: 168 },
    { month: 'T5', revenue: 75000000, orders: 198 },
    { month: 'T6', revenue: 88000000, orders: 215 },
    { month: 'T7', revenue: 95000000, orders: 234 },
  ];

  // Mock data for top products
  const topProducts = [
    { id: 1, name: 'Đắc Nhân Tâm', sales: 245, revenue: 20825000 },
    { id: 2, name: 'Nhà Giả Kim', sales: 198, revenue: 15642000 },
    { id: 3, name: 'Sapiens', sales: 156, revenue: 29484000 },
    { id: 4, name: 'Atomic Habits', sales: 142, revenue: 23430000 },
    { id: 5, name: 'Tuổi Trẻ Đáng Giá', sales: 134, revenue: 9112000 },
  ];

  // Recent orders
  const recentOrders = [
    { id: '#ORD-001', customer: 'Nguyễn Văn A', amount: 425000, status: 'delivered', date: '10/02/2026' },
    { id: '#ORD-002', customer: 'Trần Thị B', amount: 320000, status: 'pending', date: '10/02/2026' },
    { id: '#ORD-003', customer: 'Lê Văn C', amount: 550000, status: 'processing', date: '09/02/2026' },
    { id: '#ORD-004', customer: 'Phạm Thị D', amount: 280000, status: 'delivered', date: '09/02/2026' },
    { id: '#ORD-005', customer: 'Hoàng Văn E', amount: 680000, status: 'cancelled', date: '08/02/2026' },
  ];

  const getStatusBadge = (status) => {
    const statusConfig = {
      delivered: { bg: 'bg-green-100', text: 'text-green-800', label: 'Đã giao' },
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Chờ xử lý' },
      processing: { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Đang xử lý' },
      cancelled: { bg: 'bg-red-100', text: 'text-red-800', label: 'Đã hủy' }
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    
    return (
      <span className={`px-2 py-1 text-xs font-semibold rounded-full ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
        <p className="text-gray-600 mt-1">Tổng quan hoạt động kinh doanh</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.id} padding="lg" className="relative overflow-hidden">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600 mb-1">{stat.name}</p>
                  <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                  <p className={`text-sm font-medium mt-2 ${stat.textColor}`}>
                    {stat.change} từ tháng trước
                  </p>
                </div>
                <div className={`${stat.bgColor} p-3 rounded-full`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <Card padding="lg">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Doanh thu 7 tháng gần nhất</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip 
                formatter={(value) => `${(value / 1000000).toFixed(1)}M`}
                labelFormatter={(label) => `Tháng ${label}`}
              />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="revenue" 
                stroke="#0056e0" 
                strokeWidth={2}
                name="Doanh thu (VNĐ)"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Orders Chart */}
        <Card padding="lg">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Số lượng đơn hàng</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip 
                labelFormatter={(label) => `Tháng ${label}`}
              />
              <Legend />
              <Bar dataKey="orders" fill="#10b981" name="Đơn hàng" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Tables Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Products */}
        <Card padding="none">
          <div className="p-6 border-b">
            <h3 className="text-lg font-bold text-gray-900">Sản phẩm bán chạy</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sản phẩm</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Đã bán</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Doanh thu</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {topProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-900">{product.name}</td>
                    <td className="px-6 py-4 text-sm text-gray-600 text-right">{product.sales}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 text-right font-semibold">
                      {product.revenue.toLocaleString('vi-VN')}đ
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        {/* Recent Orders */}
        <Card padding="none">
          <div className="p-6 border-b">
            <h3 className="text-lg font-bold text-gray-900">Đơn hàng gần đây</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Mã đơn</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Khách hàng</th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">Tổng tiền</th>
                  <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase">Trạng thái</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {recentOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-primary-600">{order.id}</td>
                    <td className="px-6 py-4 text-sm text-gray-900">{order.customer}</td>
                    <td className="px-6 py-4 text-sm text-gray-900 text-right font-semibold">
                      {order.amount.toLocaleString('vi-VN')}đ
                    </td>
                    <td className="px-6 py-4 text-center">
                      {getStatusBadge(order.status)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;