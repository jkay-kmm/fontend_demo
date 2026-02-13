import React, { useState } from 'react';
import { Search, Eye, Filter, Calendar, X, Package, MapPin, Phone, Mail } from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';

const AdminOrders = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  // Mock orders data
  const [orders] = useState([
    {
      id: 'ORD-001',
      customer: { name: 'Nguyễn Văn A', phone: '0912345678', email: 'nguyenvana@email.com' },
      items: [
        { id: 1, title: 'Đắc Nhân Tâm', price: 85000, quantity: 2 },
        { id: 2, title: 'Nhà Giả Kim', price: 79000, quantity: 1 }
      ],
      subtotal: 249000,
      shippingFee: 30000,
      total: 279000,
      status: 'delivered',
      paymentMethod: 'cod',
      shippingAddress: '123 Đường ABC, Phường 1, Quận 1, TP.HCM',
      date: '2026-02-10',
      deliveredDate: '2026-02-13'
    },
    {
      id: 'ORD-002',
      customer: { name: 'Trần Thị B', phone: '0987654321', email: 'tranthib@email.com' },
      items: [
        { id: 3, title: 'Sapiens', price: 189000, quantity: 1 },
        { id: 4, title: 'Atomic Habits', price: 165000, quantity: 1 }
      ],
      subtotal: 354000,
      shippingFee: 0,
      total: 354000,
      status: 'pending',
      paymentMethod: 'bank',
      shippingAddress: '456 Đường XYZ, Phường 2, Quận 3, Hà Nội',
      date: '2026-02-12'
    },
    {
      id: 'ORD-003',
      customer: { name: 'Lê Văn C', phone: '0909123456', email: 'levanc@email.com' },
      items: [
        { id: 5, title: 'Bố Già', price: 125000, quantity: 3 }
      ],
      subtotal: 375000,
      shippingFee: 30000,
      total: 405000,
      status: 'processing',
      paymentMethod: 'cod',
      shippingAddress: '789 Đường DEF, Phường 5, Quận Tân Bình, TP.HCM',
      date: '2026-02-11'
    },
    {
      id: 'ORD-004',
      customer: { name: 'Phạm Thị D', phone: '0938888888', email: 'phamthid@email.com' },
      items: [
        { id: 1, title: 'Đắc Nhân Tâm', price: 85000, quantity: 1 }
      ],
      subtotal: 85000,
      shippingFee: 30000,
      total: 115000,
      status: 'cancelled',
      paymentMethod: 'cod',
      shippingAddress: '321 Đường GHI, Phường 7, Quận 10, TP.HCM',
      date: '2026-02-09',
      cancelReason: 'Khách hàng yêu cầu hủy'
    },
    {
      id: 'ORD-005',
      customer: { name: 'Hoàng Văn E', phone: '0977777777', email: 'hoangvane@email.com' },
      items: [
        { id: 2, title: 'Nhà Giả Kim', price: 79000, quantity: 2 },
        { id: 3, title: 'Sapiens', price: 189000, quantity: 1 }
      ],
      subtotal: 347000,
      shippingFee: 30000,
      total: 377000,
      status: 'shipping',
      paymentMethod: 'bank',
      shippingAddress: '555 Đường JKL, Phường 3, Quận 5, TP.HCM',
      date: '2026-02-11',
      trackingNumber: 'VN123456789'
    }
  ]);

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { bg: 'bg-yellow-100', text: 'text-yellow-800', label: 'Chờ xử lý' },
      processing: { bg: 'bg-blue-100', text: 'text-blue-800', label: 'Đang xử lý' },
      shipping: { bg: 'bg-purple-100', text: 'text-purple-800', label: 'Đang giao' },
      delivered: { bg: 'bg-green-100', text: 'text-green-800', label: 'Đã giao' },
      cancelled: { bg: 'bg-red-100', text: 'text-red-800', label: 'Đã hủy' }
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    
    return (
      <span className={`px-3 py-1 text-xs font-semibold rounded-full ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  const handleViewDetail = (order) => {
    setSelectedOrder(order);
    setShowDetailModal(true);
  };

  const filteredOrders = orders.filter(order => {
    const matchSearch = 
      order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchStatus = statusFilter === 'all' || order.status === statusFilter;
    
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Quản lý Đơn hàng</h2>
        <p className="text-gray-600 mt-1">Tổng cộng {orders.length} đơn hàng</p>
      </div>

      {/* Filters */}
      <Card padding="lg">
        <div className="flex flex-col sm:flex-row gap-4">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Tìm kiếm theo mã đơn hoặc tên khách hàng..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center space-x-2">
            <Filter size={20} className="text-gray-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
            >
              <option value="all">Tất cả trạng thái</option>
              <option value="pending">Chờ xử lý</option>
              <option value="processing">Đang xử lý</option>
              <option value="shipping">Đang giao</option>
              <option value="delivered">Đã giao</option>
              <option value="cancelled">Đã hủy</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Orders Table */}
      <Card padding="none">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Mã đơn</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Khách hàng</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ngày đặt</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Tổng tiền</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Thanh toán</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Trạng thái</th>
                <th className="px-6 py-3 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">Thao tác</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm font-medium text-primary-600">{order.id}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm">
                      <p className="font-medium text-gray-900">{order.customer.name}</p>
                      <p className="text-gray-600">{order.customer.phone}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {new Date(order.date).toLocaleDateString('vi-VN')}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900 text-right">
                    {order.total.toLocaleString('vi-VN')}đ
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                      order.paymentMethod === 'cod' 
                        ? 'bg-orange-100 text-orange-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {order.paymentMethod === 'cod' ? 'COD' : 'Chuyển khoản'}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    {getStatusBadge(order.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-center">
                    <button
                      onClick={() => handleViewDetail(order)}
                      className="inline-flex items-center space-x-1 px-3 py-1.5 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded-lg transition"
                    >
                      <Eye size={16} />
                      <span>Chi tiết</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredOrders.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">Không tìm thấy đơn hàng nào</p>
          </div>
        )}
      </Card>

      {/* Order Detail Modal */}
      {showDetailModal && selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-6 border-b bg-gray-50">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Chi tiết đơn hàng</h3>
                <p className="text-sm text-gray-600 mt-1">Mã đơn: {selectedOrder.id}</p>
              </div>
              <button
                onClick={() => setShowDetailModal(false)}
                className="p-2 hover:bg-gray-200 rounded-lg transition"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 space-y-6">
              {/* Order Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Customer Info */}
                <Card padding="lg" className="bg-gray-50">
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center">
                    <Package size={20} className="mr-2 text-primary-500" />
                    Thông tin khách hàng
                  </h4>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center">
                      <span className="text-gray-600 w-24">Họ tên:</span>
                      <span className="font-semibold">{selectedOrder.customer.name}</span>
                    </div>
                    <div className="flex items-center">
                      <Phone size={14} className="text-gray-400 mr-2" />
                      <span className="text-gray-600 w-20">SĐT:</span>
                      <span className="font-semibold">{selectedOrder.customer.phone}</span>
                    </div>
                    <div className="flex items-center">
                      <Mail size={14} className="text-gray-400 mr-2" />
                      <span className="text-gray-600 w-20">Email:</span>
                      <span className="font-semibold">{selectedOrder.customer.email}</span>
                    </div>
                  </div>
                </Card>

                {/* Shipping Info */}
                <Card padding="lg" className="bg-gray-50">
                  <h4 className="font-bold text-gray-900 mb-4 flex items-center">
                    <MapPin size={20} className="mr-2 text-primary-500" />
                    Địa chỉ giao hàng
                  </h4>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {selectedOrder.shippingAddress}
                  </p>
                  {selectedOrder.trackingNumber && (
                    <div className="mt-4 pt-4 border-t">
                      <p className="text-xs text-gray-600">Mã vận đơn:</p>
                      <p className="text-sm font-semibold text-primary-600">{selectedOrder.trackingNumber}</p>
                    </div>
                  )}
                </Card>
              </div>

              {/* Order Items */}
              <div>
                <h4 className="font-bold text-gray-900 mb-4">Sản phẩm đã đặt</h4>
                <div className="border rounded-lg overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Sản phẩm</th>
                        <th className="px-4 py-3 text-center text-xs font-medium text-gray-500 uppercase">Số lượng</th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Đơn giá</th>
                        <th className="px-4 py-3 text-right text-xs font-medium text-gray-500 uppercase">Thành tiền</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y">
                      {selectedOrder.items.map((item) => (
                        <tr key={item.id}>
                          <td className="px-4 py-3 text-sm font-medium text-gray-900">{item.title}</td>
                          <td className="px-4 py-3 text-sm text-gray-600 text-center">x{item.quantity}</td>
                          <td className="px-4 py-3 text-sm text-gray-900 text-right">
                            {item.price.toLocaleString('vi-VN')}đ
                          </td>
                          <td className="px-4 py-3 text-sm font-semibold text-gray-900 text-right">
                            {(item.price * item.quantity).toLocaleString('vi-VN')}đ
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Order Summary */}
              <div className="border-t pt-4">
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Tạm tính:</span>
                  <span className="font-semibold">{selectedOrder.subtotal.toLocaleString('vi-VN')}đ</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-gray-600">Phí vận chuyển:</span>
                  <span className="font-semibold">
                    {selectedOrder.shippingFee === 0 ? (
                      <span className="text-green-600">Miễn phí</span>
                    ) : (
                      `${selectedOrder.shippingFee.toLocaleString('vi-VN')}đ`
                    )}
                  </span>
                </div>
                <div className="flex justify-between pt-2 border-t">
                  <span className="font-bold text-lg">Tổng cộng:</span>
                  <span className="font-bold text-lg text-primary-500">
                    {selectedOrder.total.toLocaleString('vi-VN')}đ
                  </span>
                </div>
              </div>

              {/* Order Status & Actions */}
              <div className="flex items-center justify-between pt-4 border-t">
                <div>
                  <p className="text-sm text-gray-600 mb-2">Trạng thái hiện tại:</p>
                  {getStatusBadge(selectedOrder.status)}
                </div>

                {selectedOrder.status !== 'delivered' && selectedOrder.status !== 'cancelled' && (
                  <div className="space-x-2">
                    <Button size="sm" variant="outline">Cập nhật trạng thái</Button>
                    <Button size="sm" variant="danger">Hủy đơn</Button>
                  </div>
                )}
              </div>

              {/* Cancel Reason */}
              {selectedOrder.cancelReason && (
                <div className="bg-red-50 border border-red-200 p-4 rounded-lg">
                  <p className="text-sm font-semibold text-red-900 mb-1">Lý do hủy:</p>
                  <p className="text-sm text-red-700">{selectedOrder.cancelReason}</p>
                </div>
              )}

              {/* Dates Info */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600">Ngày đặt hàng:</p>
                  <p className="font-semibold">{new Date(selectedOrder.date).toLocaleDateString('vi-VN')}</p>
                </div>
                {selectedOrder.deliveredDate && (
                  <div>
                    <p className="text-gray-600">Ngày giao hàng:</p>
                    <p className="font-semibold">{new Date(selectedOrder.deliveredDate).toLocaleDateString('vi-VN')}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-6 border-t bg-gray-50 flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setShowDetailModal(false)}>
                Đóng
              </Button>
              <Button>In đơn hàng</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;