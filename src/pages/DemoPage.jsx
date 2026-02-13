import React from 'react';
import { Button, Input, Card, BookCard, Loading } from '../components/common';
import { Search, Mail, User } from 'lucide-react';

/**
 * TRANG NÀY DEMO TẤT CẢ COMPONENTS
 * Để xem demo, thêm route này vào App.jsx:
 * <Route path="/demo" element={<DemoPage />} />
 */

const DemoPage = () => {
  const mockBook = {
    id: 1,
    title: 'Clean Code: A Handbook of Agile Software Craftsmanship',
    author: 'Robert C. Martin',
    price: 350000,
    originalPrice: 450000,
    image: 'https://placehold.co/200x300/0056e0/white?text=Clean+Code',
    rating: 4.8,
    reviewCount: 1234,
    discount: 22,
    isNew: false,
    stock: 15
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8">Components Demo</h1>

      {/* Buttons */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Buttons</h2>
        <Card padding="lg">
          <div className="space-y-4">
            <div className="flex flex-wrap gap-3">
              <Button variant="primary">Primary Button</Button>
              <Button variant="secondary">Secondary Button</Button>
              <Button variant="outline">Outline Button</Button>
              <Button variant="ghost">Ghost Button</Button>
              <Button variant="danger">Danger Button</Button>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
            
            <div className="flex flex-wrap gap-3">
              <Button disabled>Disabled Button</Button>
            </div>
          </div>
        </Card>
      </section>

      {/* Inputs */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Inputs</h2>
        <Card padding="lg">
          <div className="space-y-4 max-w-md">
            <Input 
              label="Email"
              type="email"
              placeholder="example@email.com"
              icon={Mail}
            />
            
            <Input 
              label="Tên người dùng"
              placeholder="Nhập tên của bạn"
              icon={User}
              required
            />
            
            <Input 
              label="Email có lỗi"
              type="email"
              placeholder="example@email.com"
              error="Email không hợp lệ"
              icon={Mail}
            />
            
            <Input 
              label="Disabled Input"
              disabled
              value="Cannot edit"
            />
          </div>
        </Card>
      </section>

      {/* Cards */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Cards</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card padding="lg">
            <h3 className="font-bold text-lg mb-2">Basic Card</h3>
            <p className="text-gray-600">This is a basic card with normal padding.</p>
          </Card>

          <Card hover padding="lg">
            <h3 className="font-bold text-lg mb-2">Hoverable Card</h3>
            <p className="text-gray-600">This card has hover effect.</p>
          </Card>

          <Card padding="lg">
            <Card.Header>
              <h3 className="font-bold text-lg">Card with Header</h3>
            </Card.Header>
            <Card.Body>
              <p className="text-gray-600">This is the body content.</p>
            </Card.Body>
            <Card.Footer>
              <Button size="sm">Action</Button>
            </Card.Footer>
          </Card>
        </div>
      </section>

      {/* BookCard */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Book Card</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <BookCard book={mockBook} />
          <BookCard book={{ ...mockBook, id: 2, isNew: true, discount: null }} />
          <BookCard book={{ ...mockBook, id: 3, stock: 0 }} />
        </div>
      </section>

      {/* Loading */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Loading States</h2>
        <Card padding="lg">
          <div className="space-y-8">
            <div>
              <p className="mb-4 font-semibold">Small Loading</p>
              <Loading size="sm" text="" />
            </div>
            
            <div>
              <p className="mb-4 font-semibold">Medium Loading</p>
              <Loading size="md" />
            </div>
            
            <div>
              <p className="mb-4 font-semibold">Large Loading</p>
              <Loading size="lg" text="Đang tải dữ liệu..." />
            </div>
          </div>
        </Card>
      </section>

      {/* Color Palette */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Color Palette</h2>
        <Card padding="lg">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map(shade => (
              <div key={shade} className="text-center">
                <div className={`bg-primary-${shade} h-16 rounded mb-2`}></div>
                <p className="text-sm">primary-{shade}</p>
              </div>
            ))}
          </div>
        </Card>
      </section>

      {/* Typography */}
      <section className="mb-12">
        <h2 className="text-2xl font-bold mb-4">Typography</h2>
        <Card padding="lg">
          <h1 className="text-4xl font-bold mb-2">Heading 1 - 4xl</h1>
          <h2 className="text-3xl font-bold mb-2">Heading 2 - 3xl</h2>
          <h3 className="text-2xl font-bold mb-2">Heading 3 - 2xl</h3>
          <h4 className="text-xl font-bold mb-2">Heading 4 - xl</h4>
          <p className="text-base mb-2">Body text - base</p>
          <p className="text-sm mb-2">Small text - sm</p>
          <p className="text-xs">Extra small text - xs</p>
        </Card>
      </section>
    </div>
  );
};

export default DemoPage;
