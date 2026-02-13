# 🚀 HƯỚNG DẪN CÀI ĐẶT DỰ ÁN BOOKSTORE

## 📋 Yêu Cầu Hệ Thống

- Node.js: >= 18.0.0
- npm: >= 9.0.0 hoặc yarn >= 1.22.0
- Git (tùy chọn)

## 🔧 Các Bước Cài Đặt

### Bước 1: Kiểm tra Node.js và npm

```bash
node --version
npm --version
```

### Bước 2: Di chuyển vào thư mục dự án

```bash
cd d:\fontend\Document\Website\demo
```

### Bước 3: Cài đặt dependencies (Đã hoàn thành)

**Các packages đã được cài đặt:**

```bash
# Core dependencies
npm install react react-dom

# Routing
npm install react-router-dom

# State Management
npm install zustand

# HTTP Client
npm install axios

# Icons
npm install lucide-react

# Styling
npm install -D tailwindcss postcss autoprefixer
```

### Bước 4: Cấu hình Environment Variables

Tạo file `.env` từ `.env.example`:

```bash
# Copy file
copy .env.example .env
```

Hoặc tạo thủ công file `.env` với nội dung:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### Bước 5: Chạy Development Server

```bash
npm run dev
```

Dự án sẽ chạy tại: `http://localhost:5173`

### Bước 6: Build cho Production

```bash
npm run build
```

Output sẽ được tạo trong thư mục `dist/`

### Bước 7: Preview Production Build

```bash
npm run preview
```

## 📦 Các Dependencies Đã Cài Đặt

### Production Dependencies:
- `react`: ^19.2.0
- `react-dom`: ^19.2.0
- `react-router-dom`: ^7.13.0
- `zustand`: ^5.0.11
- `axios`: ^1.13.5
- `lucide-react`: ^0.563.0

### Development Dependencies:
- `vite`: ^7.3.1
- `tailwindcss`: ^4.1.18
- `postcss`: ^8.5.6
- `autoprefixer`: ^10.4.24
- `@vitejs/plugin-react`: ^5.1.1
- `eslint`: ^9.39.1

## 🎨 Design System

### Màu Sắc Chính

- **Primary Blue**: `#0056e0` (Xanh dương đậm)
- **Background**: `#f9fafb` (Gray-50)
- **Text**: `#111827` (Gray-900)

### Font Chữ

- **Primary Font**: Inter (Google Fonts)
- **Fallback**: Roboto, sans-serif

### Breakpoints (Tailwind)

- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px
- `2xl`: 1536px

## 📁 Cấu Trúc Dự Án

```
demo/
├── src/
│   ├── components/
│   │   ├── common/          # Button, Input, Card
│   │   └── layout/          # Header, Footer, Layout
│   ├── pages/               # HomePage, CartPage, LoginPage
│   ├── context/             # cartStore, authStore (Zustand)
│   ├── services/            # axios, api
│   ├── utils/               # helpers, constants
│   ├── assets/              # images, icons
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/
├── .env
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── package.json
```

## 🔌 API Backend Configuration

Dự án sử dụng Axios để gọi API từ backend Node.js.

**Base URL mặc định**: `http://localhost:5000/api`

Để thay đổi, sửa file `.env`:

```env
VITE_API_BASE_URL=https://your-backend-api.com/api
```

## 🛠️ Scripts Available

```bash
# Chạy development server
npm run dev

# Build cho production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🐛 Troubleshooting

### Lỗi: Port 5173 đã được sử dụng

Thay đổi port trong `vite.config.js`:

```js
export default defineConfig({
  server: {
    port: 3000
  }
})
```

### Lỗi: Module not found

Xóa node_modules và cài lại:

```bash
rmdir /s /q node_modules
npm install
```

### Lỗi: Tailwind CSS không hoạt động

Kiểm tra file `tailwind.config.js` và `postcss.config.js` đã được tạo đúng.

## 📞 Support

Nếu gặp vấn đề, vui lòng:
1. Kiểm tra lại các bước cài đặt
2. Đảm bảo Node.js và npm đã được cài đặt đúng version
3. Xóa `node_modules` và cài lại nếu cần

## 🎯 Next Steps

1. ✅ Dự án đã được khởi tạo thành công
2. ✅ Tất cả dependencies đã được cài đặt
3. ✅ Cấu trúc thư mục chuẩn đã được tạo
4. ✅ Components tái sử dụng đã sẵn sàng
5. ✅ State management (Zustand) đã được setup
6. ✅ API services đã được cấu hình

**Bây giờ bạn có thể:**
- Chạy `npm run dev` để xem demo
- Tích hợp với backend API
- Phát triển thêm các trang mới
- Tùy chỉnh design theo ý muốn

---

**Happy Coding! 🚀**
