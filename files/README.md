# 紙魂館 • Tiệm Giấy Huyền Bí
## Chinese Occult Paper Shop - Dark Fantasy Website

Một website hoàn chỉnh với chủ đề dark fantasy / occult / horror aesthetic, lấy cảm hứng từ văn hóa giấy mã và bùa chú Trung Hoa.

---

## 📂 Cấu trúc File

```
紙魂館/
├── index.html          # Trang chủ
├── blog.html           # Trang blog/thư khố
├── characters.html     # Trang nhân vật OC
├── projects.html       # Trang dự án/worldbuilding
├── about.html          # Trang giới thiệu
├── style.css           # CSS chính (39KB)
├── script.js           # JavaScript tương tác (15KB)
└── README.md           # File hướng dẫn này
```

---

## 🚀 Cách Sử Dụng

### Bước 1: Tải xuống tất cả files
Tải tất cả 7 files về cùng một thư mục trên máy tính của bạn.

### Bước 2: Mở website
Mở file `index.html` bằng trình duyệt web (Chrome, Firefox, Edge, Safari).

### Bước 3: Tùy chỉnh nội dung
Đọc phần **Tùy Chỉnh** bên dưới để thay đổi text và hình ảnh.

---

## 🎨 Tính Năng Đặc Biệt

### 🦋 Con Trỏ Bướm Đỏ
- Con trỏ chuột được thay bằng bướm đỏ với animation
- Tự động ẩn trên thiết bị cảm ứng

### 🌸 Hiệu Ứng Click
- Mỗi lần click tạo ra cánh hoa đỏ bay rơi
- 8 cánh hoa mỗi lần click với animation độc đáo

### 🏮 Đèn Lồng & Giấy Bùa Bay
- Đèn lồng đỏ bay lơ lửng trên nền
- Giấy bùa trôi dạt với chữ "符"
- Sương mù dịch chuyển nhẹ nhàng

### ✨ Animation Mượt Mà
- Glow effect trên text
- Hover transitions trên cards
- Smooth scroll giữa các section
- Fade-in khi scroll xuống

### 🎭 Tương Tác Nhân Vật
- Click "Xem Chi Tiết" để mở rộng thông tin nhân vật
- Bao gồm: tính cách, tiểu sử, năng lực
- Animation mở/đóng mượt mà

### 🖼️ Modal Ảnh
- Click vào ảnh nhân vật/blog để xem phóng to
- Click bất kỳ đâu để đóng

### 🎵 Toggle Âm Thanh (Tùy Chọn)
- Code đã có sẵn trong script.js
- Uncomment dòng `createSoundToggle()` để kích hoạt
- Cần thêm file audio riêng

### 🎮 Easter Eggs
1. **Konami Code**: ↑ ↑ ↓ ↓ ← → ← → B A (hiệu ứng đặc biệt)
2. **Click vào Ấn Phong**: Tạo hiệu ứng máu rơi
3. **Console Messages**: Mở DevTools để xem thông điệp bí mật

---

## 🔧 Tùy Chỉnh

### 1️⃣ Thay Đổi Hình Ảnh

Tất cả hình ảnh hiện đang dùng placeholder. Thay thế URL trong HTML:

```html
<!-- Tìm dòng như thế này: -->
<img src="https://placehold.co/800x600/1a0000/8b0000?text=Truyen+Chinh" alt="...">

<!-- Thay bằng: -->
<img src="path/to/your/image.jpg" alt="...">
```

**Kích thước ảnh khuyến nghị:**
- Hero/Banner: 1200x500px
- Character Portrait: 400x600px
- Blog Post: 600x400px
- Featured Items: 800x600px

### 2️⃣ Thay Đổi Màu Sắc

Mở `style.css` và chỉnh sửa CSS Variables (dòng 8-20):

```css
:root {
    --color-bg-dark: #0a0000;        /* Nền tối nhất */
    --color-blood-red: #8b0000;      /* Đỏ máu */
    --color-crimson: #dc143c;        /* Đỏ tươi */
    --color-red-glow: #ff0000;       /* Ánh đỏ */
    /* ... */
}
```

### 3️⃣ Thay Đổi Font Chữ

Website sử dụng Google Fonts. Để đổi font, sửa trong `<head>` của mỗi file HTML:

```html
<link href="https://fonts.googleapis.com/css2?family=YOUR_FONT&display=swap" rel="stylesheet">
```

Sau đó cập nhật CSS variables:

```css
:root {
    --font-chinese: 'Your Chinese Font', serif;
    --font-handwriting: 'Your Handwriting Font', cursive;
    --font-display: 'Your Display Font', serif;
}
```

### 4️⃣ Thêm Nhân Vật Mới

Copy một khối `.character-card` trong `characters.html` và thay đổi:
- Hình ảnh
- Tên (Trung & Việt)
- Danh hiệu
- Vai trò & Thuộc tính
- Tính cách, Tiểu sử, Năng lực

### 5️⃣ Thêm Blog Post Mới

Copy một khối `.blog-post` trong `blog.html` và thay:
- Hình ảnh
- Ngày tháng
- Tiêu đề
- Trích đoạn
- Tags

### 6️⃣ Chỉnh Sửa Trang About

Trong `about.html`, tìm và thay:
- `[Tên Của Bạn]` → tên thật của bạn
- Profile description
- Kỹ năng
- Nguồn cảm hứng
- Links mạng xã hội

---

## 📱 Responsive Design

Website tự động điều chỉnh cho:
- **Desktop**: 1400px+ (hiển thị đầy đủ)
- **Tablet**: 768px-1024px (grid 2 cột)
- **Mobile**: 480px-768px (grid 1 cột)
- **Small Mobile**: <480px (tối ưu cho màn hình nhỏ)

---

## 🌐 Trình Duyệt Hỗ Trợ

✅ Chrome/Edge 90+
✅ Firefox 88+
✅ Safari 14+
✅ Opera 76+

⚠️ Không hỗ trợ Internet Explorer

---

## 🎯 SEO & Performance

### Tối Ưu Hóa:
1. **Thêm meta tags** trong `<head>`:
```html
<meta name="description" content="Mô tả website của bạn">
<meta name="keywords" content="dark fantasy, occult, giấy mã, bùa chú">
<meta property="og:image" content="link-to-preview-image.jpg">
```

2. **Compress ảnh** trước khi upload:
   - Dùng TinyPNG, Squoosh, hoặc ImageOptim
   - Format khuyến nghị: WebP hoặc JPG (quality 80-85%)

3. **Minify CSS/JS** khi deploy:
   - Dùng tools như CSSNano, UglifyJS

---

## 🔐 Bảo Mật

- Không có backend, thuần HTML/CSS/JS
- An toàn để host trên GitHub Pages, Netlify, Vercel
- Không lưu trữ dữ liệu người dùng

---

## 📤 Deploy Website

### GitHub Pages (Miễn Phí):
1. Tạo repository mới trên GitHub
2. Upload tất cả files
3. Vào Settings → Pages
4. Chọn branch main → Save
5. Website sẽ có tại: `https://username.github.io/repo-name`

### Netlify (Miễn Phí):
1. Kéo thả thư mục vào netlify.com/drop
2. Website được deploy ngay lập tức

### Vercel (Miễn Phí):
1. Kết nối GitHub repo với vercel.com
2. Auto-deploy khi có thay đổi

---

## 🐛 Troubleshooting

### Ảnh không hiển thị?
- Kiểm tra đường dẫn file
- Đảm bảo tên file không có ký tự đặc biệt
- Dùng đường dẫn tương đối: `./images/photo.jpg`

### Animation không chạy?
- Mở Console (F12) kiểm tra lỗi
- Đảm bảo `script.js` được load đúng

### Font chữ Trung Quốc không hiển thị?
- Cần kết nối internet để load Google Fonts
- Hoặc download fonts về và dùng `@font-face`

### Mobile menu không mở?
- Kiểm tra `script.js` đã load chưa
- Thử clear cache trình duyệt

---

## 💡 Tips & Tricks

### 1. Thêm Âm Thanh Nền
```html
<!-- Thêm vào cuối <body> -->
<audio id="ambient-sound" loop>
    <source src="path/to/ambient.mp3" type="audio/mpeg">
</audio>
```

### 2. Thêm Video Background
```html
<video autoplay muted loop class="video-bg">
    <source src="path/to/video.mp4" type="video/mp4">
</video>
```

### 3. Custom Favicon
```html
<!-- Thêm vào <head> -->
<link rel="icon" type="image/png" href="path/to/favicon.png">
```

### 4. Analytics
```html
<!-- Thêm Google Analytics hoặc Plausible -->
<!-- Paste code vào <head> -->
```

---

## 📚 Học Thêm

Nếu muốn mở rộng website:
- **JavaScript**: Thêm features như comments, search, filters
- **Backend**: Kết nối với database (MongoDB, Firebase)
- **CMS**: Tích hợp Contentful, Sanity hoặc Strapi
- **Animation**: Thêm GSAP, Framer Motion cho effects phức tạp

---

## 🎨 Color Palette Reference

```
Tối Nhất:     #0a0000  rgb(10, 0, 0)
Tối Vừa:      #1a0000  rgb(26, 0, 0)
Tối Nhạt:     #2a0a0a  rgb(42, 10, 10)
Đỏ Máu:       #8b0000  rgb(139, 0, 0)
Đỏ Tươi:      #dc143c  rgb(220, 20, 60)
Đỏ Phát Sáng: #ff0000  rgb(255, 0, 0)
Xám Tro:      #4a4a4a  rgb(74, 74, 74)
Khói:         #6a6a6a  rgb(106, 106, 106)
Giấy:         #f5e6d3  rgb(245, 230, 211)
Vàng:         #d4af37  rgb(212, 175, 55)
```

---

## ✨ Credits

**Thiết Kế & Code**: Tạo bởi Claude (Anthropic)
**Fonts**: Google Fonts (Noto Serif SC, Ma Shan Zheng, Cinzel)
**Cảm Hứng**: Văn hóa giấy mã Trung Hoa, aesthetic occult/dark fantasy

---

## 📧 Liên Hệ & Support

Nếu cần help:
1. Kiểm tra Console (F12) xem có lỗi không
2. Google lỗi cụ thể
3. Hỏi trên Stack Overflow

---

## 🔮 Future Enhancements

Những tính năng có thể thêm sau:
- [ ] Tìm kiếm blog posts
- [ ] Filter nhân vật theo thuộc tính
- [ ] Dark/Light mode toggle
- [ ] Đa ngôn ngữ (EN/VI/CN)
- [ ] RSS feed
- [ ] Comments system
- [ ] Portfolio gallery
- [ ] Character relationship map
- [ ] Interactive worldbuilding timeline

---

## 📜 License

Website này là free to use và customize cho mục đích cá nhân.
Nếu sử dụng, credit là đánh giá cao nhưng không bắt buộc.

---

**紙魂館 • 願紙上魂魄永不滅**

*Tiệm Giấy Huyền Bí - Nơi Lưu Giữ Hồn Phách*

---
