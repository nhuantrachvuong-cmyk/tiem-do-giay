# 🚀 Hướng Dẫn Deploy Website với Decap CMS

## 📋 Tổng Quan

Hướng dẫn này sẽ giúp bạn deploy website **紙魂館** lên GitHub Pages với Decap CMS (Netlify CMS), cho phép bạn quản lý nội dung không cần code.

### ✨ Sau Khi Deploy Xong, Bạn Có Thể:
- ✅ Đăng nhập vào `/admin` bằng GitHub
- ✅ Tạo bài viết blog mới
- ✅ Thêm/chỉnh sửa nhân vật OC
- ✅ Quản lý dự án worldbuilding
- ✅ Upload ảnh trực tiếp
- ✅ Preview trước khi publish
- ✅ Website tự động cập nhật khi bạn publish

---

## 🔧 Yêu Cầu Trước Khi Bắt Đầu

1. **Tài khoản GitHub** (miễn phí) - [Đăng ký tại đây](https://github.com/signup)
2. **Tài khoản Netlify** (miễn phí) - [Đăng ký tại đây](https://app.netlify.com/signup)
3. **Git** cài đặt trên máy - [Tải về](https://git-scm.com/downloads) (tùy chọn, có thể dùng GitHub web)

---

## 📦 Phần 1: Chuẩn Bị Files

### Bước 1.1: Tải Website Về Máy

1. Download tất cả files từ outputs
2. Giải nén vào một folder, ví dụ: `chi-hon-quan`

### Bước 1.2: Cấu Trúc Folder

Đảm bảo bạn có cấu trúc folder như sau:

```
chi-hon-quan/
├── admin/
│   ├── index.html
│   └── config.yml
├── assets/
│   └── images/
│       └── uploads/          # Folder lưu ảnh upload
├── _data/
│   ├── settings.yml
│   └── about.yml
├── _posts/
│   └── 2026-02-05-loi-nguyen-giay-do.md
├── _characters/
│   └── hong-diep.md
├── _projects/
│   └── (empty - sẽ tạo qua CMS)
├── index.html
├── blog.html
├── characters.html
├── projects.html
├── about.html
├── style.css
├── script.js
├── cms-loader.js            # File render markdown
├── README.md
└── DEPLOY_GUIDE.md
```

---

## 🐙 Phần 2: Upload Lên GitHub

### Bước 2.1: Tạo Repository Mới

1. Đăng nhập vào GitHub
2. Click nút **"New repository"** (góc trên bên phải)
3. Điền thông tin:
   - **Repository name**: `chi-hon-quan` (hoặc tên bạn thích)
   - **Description**: `紙魂館 - Tiệm Giấy Huyền Bí`
   - **Public** (để deploy miễn phí)
   - ✅ **Add a README file** - KHÔNG TICK
   - Click **"Create repository"**

### Bước 2.2: Upload Files

**Cách 1: Dùng GitHub Web (Dễ nhất)**

1. Trong repository vừa tạo, click **"uploading an existing file"**
2. Kéo thả tất cả files và folders vào
3. Scroll xuống, điền commit message: "Initial commit"
4. Click **"Commit changes"**

**Cách 2: Dùng Git Command Line**

```bash
# Mở terminal trong folder chi-hon-quan
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/chi-hon-quan.git
git push -u origin main
```

*(Thay `USERNAME` bằng tên GitHub của bạn)*

---

## 🌐 Phần 3: Deploy Lên Netlify

### Bước 3.1: Kết Nối GitHub với Netlify

1. Đăng nhập vào [Netlify](https://app.netlify.com/)
2. Click **"Add new site"** → **"Import an existing project"**
3. Click **"Deploy with GitHub"**
4. Authorize Netlify truy cập GitHub (lần đầu tiên)
5. Chọn repository `chi-hon-quan`

### Bước 3.2: Cấu Hình Build Settings

Để trống tất cả (vì đây là static site):

- **Branch to deploy**: `main`
- **Build command**: (để trống)
- **Publish directory**: (để trống hoặc `/`)
- Click **"Deploy site"**

### Bước 3.3: Đợi Deploy Hoàn Tất

- Netlify sẽ build và deploy (1-2 phút)
- Khi xong, bạn sẽ thấy URL: `https://random-name-123456.netlify.app`
- Click vào URL để xem website

---

## 🔐 Phần 4: Kích Hoạt Decap CMS

### Bước 4.1: Bật Identity Service

1. Trong Netlify dashboard, vào **Site settings**
2. Sidebar → **Identity**
3. Click **"Enable Identity"**

### Bước 4.2: Bật Git Gateway

1. Vẫn trong **Identity** section
2. Scroll xuống **"Git Gateway"**
3. Click **"Enable Git Gateway"**

### Bước 4.3: Cho Phép Registration

1. Trong **Identity** → **Settings and usage**
2. Click **"Edit settings"**
3. **Registration**: Chọn **"Invite only"** (an toàn hơn)
4. **External providers**: Bật **GitHub** (recommended)
5. Click **"Save"**

---

## 👤 Phần 5: Tạo Admin User

### Bước 5.1: Invite Yourself

1. Trong **Identity** tab
2. Click **"Invite users"**
3. Nhập email của bạn
4. Click **"Send"**

### Bước 5.2: Accept Invitation

1. Check email (có thể trong spam)
2. Click link trong email
3. Tạo password
4. Đăng nhập

---

## 🎨 Phần 6: Sử Dụng CMS

### Bước 6.1: Truy Cập Admin Panel

1. Vào `https://your-site.netlify.app/admin`
2. Đăng nhập bằng email/password hoặc GitHub
3. Bạn sẽ thấy Decap CMS dashboard

### Bước 6.2: Tạo Blog Post Mới

1. Sidebar → **Blog Posts**
2. Click **"New Blog Posts"**
3. Điền thông tin:
   - Tiêu đề
   - Ngày đăng
   - Upload ảnh
   - Chọn danh mục
   - Thêm tags
   - Viết nội dung (markdown supported)
4. Click **"Save"** (draft) hoặc **"Publish"** (live ngay)

### Bước 6.3: Tạo Nhân Vật Mới

1. Sidebar → **Nhân Vật**
2. Click **"New Nhân Vật"**
3. Điền:
   - Tên (Việt & Trung)
   - Upload ảnh
   - Danh hiệu, vai trò
   - Traits, tính cách
   - Năng lực
4. Preview ở bên phải
5. **Publish**

### Bước 6.4: Workflow (Draft → Review → Publish)

- **Save**: Lưu draft, chưa public
- **Set status to 'In review'**: Đánh dấu cần review
- **Publish**: Đẩy lên website live
- Netlify tự động rebuild khi bạn publish (2-3 phút)

---

## 🔧 Phần 7: Cập Nhật Config

### Bước 7.1: Sửa Repository Name trong config.yml

1. Vào repository GitHub
2. Mở file `admin/config.yml`
3. Click **Edit** (icon bút chì)
4. Tìm dòng:

```yaml
# backend:
#   name: github
#   repo: your-username/your-repo-name
```

5. Bỏ comment và sửa thành:

```yaml
backend:
  name: git-gateway
  branch: main
```

6. **Commit changes**

### Bước 7.2: Kiểm Tra Media Folder

Đảm bảo folder `assets/images/uploads` tồn tại (GitHub cần ít nhất 1 file):

1. Tạo file `.gitkeep` trong `assets/images/uploads/`
2. Hoặc upload 1 ảnh bất kỳ

---

## ✅ Phần 8: Kiểm Tra & Test

### Test 1: Admin Login

- Vào `/admin`
- Đăng nhập thành công ✅

### Test 2: Create Content

- Tạo 1 blog post test
- Publish
- Đợi Netlify build (check **Deploys** tab)
- Refresh website → bài mới xuất hiện ✅

### Test 3: Upload Image

- Trong CMS, upload 1 ảnh
- Check folder `assets/images/uploads` trên GitHub
- Ảnh xuất hiện ✅

### Test 4: Edit Existing Content

- Edit 1 nhân vật có sẵn
- Publish
- Website cập nhật ✅

---

## 🎯 Phần 9: Tùy Chỉnh Domain (Tùy Chọn)

### Bước 9.1: Custom Subdomain

1. Netlify dashboard → **Domain settings**
2. Click **"Options"** → **"Edit site name"**
3. Đổi thành: `chi-hon-quan.netlify.app`
4. Giờ site của bạn là: `https://chi-hon-quan.netlify.app`

### Bước 9.2: Custom Domain (Có Domain Riêng)

1. **Domain settings** → **"Add custom domain"**
2. Nhập domain của bạn: `chinonquan.com`
3. Netlify sẽ hướng dẫn cập nhật DNS
4. Chờ DNS propagate (24-48 giờ)
5. Netlify tự động cấp SSL (HTTPS)

---

## 🐛 Phần 10: Troubleshooting

### ❌ Lỗi: "Login Failed"

**Nguyên nhân**: Git Gateway chưa được kích hoạt

**Giải pháp**:
1. Vào Netlify → **Identity** → **Git Gateway**
2. Đảm bảo "Enabled" ✅
3. Logout và login lại

---

### ❌ Lỗi: "Config Error"

**Nguyên nhân**: Sai cú pháp YAML trong `config.yml`

**Giải pháp**:
1. Mở `admin/config.yml`
2. Kiểm tra indentation (phải dùng spaces, không dùng tabs)
3. Validate YAML tại: http://www.yamllint.com/
4. Fix lỗi và commit lại

---

### ❌ Lỗi: "Cannot Upload Images"

**Nguyên nhân**: Folder `assets/images/uploads` không tồn tại

**Giải pháp**:
1. Tạo folder structure:
```
assets/
  images/
    uploads/
      .gitkeep
```
2. Commit và push
3. Thử upload lại

---

### ❌ Blog Posts Không Hiển Thị

**Nguyên nhân**: `cms-loader.js` chưa được include

**Giải pháp**:
1. Mở `blog.html`
2. Thêm trước `</body>`:

```html
<script src="cms-loader.js"></script>
```

3. Commit và deploy

---

### ❌ Netlify Build Lâu

**Bình thường**: 2-3 phút
**Lâu bất thường**: > 5 phút

**Giải pháp**:
1. Check **Deploys** → **Deploy log**
2. Xem có lỗi gì không
3. Thường là do ảnh quá lớn → compress trước khi upload

---

## 📚 Phần 11: Tips & Best Practices

### ✅ Tổ Chức Content

```
_posts/
  2026-02-05-loi-nguyen-giay-do.md
  2026-02-10-tiem-bua-chu.md
  2026-02-15-buom-do-trong-dem.md

_characters/
  hong-diep.md
  minh-nguyet.md
  thanh-van.md
  hac-vo.md

_projects/
  pho-ma.md
  he-thong-an-phong.md
```

### ✅ Naming Convention

- Files: lowercase, dashes (`loi-nguyen-giay-do.md`)
- Dates: YYYY-MM-DD format (`2026-02-05`)
- Images: descriptive names (`hong-diep-portrait.jpg`)

### ✅ Image Optimization

1. Resize trước khi upload:
   - Blog: 1200x800px
   - Character: 600x900px
   - Thumbnails: 400x300px

2. Compress:
   - Dùng TinyPNG, Squoosh
   - Target: < 200KB per image

3. Format:
   - Photos: JPG (quality 85%)
   - Graphics: PNG
   - Modern browsers: WebP

### ✅ Backup

Định kỳ download toàn bộ repository về máy:

```bash
git clone https://github.com/USERNAME/chi-hon-quan.git
```

---

## 🔄 Phần 12: Workflow Hằng Ngày

### Viết Bài Mới

1. Vào `/admin`
2. **Blog Posts** → **New**
3. Viết content
4. Upload ảnh
5. **Save** (draft)
6. Preview
7. **Publish** khi ready

### Chỉnh Sửa Nhân Vật

1. **Nhân Vật** → Chọn character
2. Edit thông tin
3. **Update**
4. Netlify auto-deploy

### Quản Lý Ảnh

- Tất cả ảnh upload tự động vào `assets/images/uploads`
- Xem trên GitHub để delete ảnh không dùng
- Netlify không tự động xóa ảnh cũ

---

## 📈 Phần 13: Analytics (Tùy Chọn)

### Google Analytics

1. Tạo property tại [analytics.google.com](https://analytics.google.com/)
2. Lấy tracking ID (G-XXXXXXXXXX)
3. Thêm vào `<head>` của mỗi HTML file:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Netlify Analytics (Paid)

- Vào **Analytics** tab
- Enable ($9/month)
- Real-time data, no cookies needed

---

## 🎓 Phần 14: Học Thêm

### Markdown Syntax

- Headers: `# H1`, `## H2`, `### H3`
- Bold: `**text**`
- Italic: `*text*`
- Links: `[text](url)`
- Images: `![alt](url)`
- Lists: `- item` hoặc `1. item`
- Code: \`code\` hoặc \`\`\`code block\`\`\`

### Decap CMS Docs

- Official: https://decapcms.org/docs/
- Widgets: https://decapcms.org/docs/widgets/
- Examples: https://github.com/decaporg/decap-cms

---

## ⚡ Quick Reference

### URLs Quan Trọng

```
Website:      https://your-site.netlify.app
Admin:        https://your-site.netlify.app/admin
GitHub Repo:  https://github.com/USERNAME/chi-hon-quan
Netlify:      https://app.netlify.com/
```

### File Quan Trọng

```
admin/config.yml          - CMS config
_posts/*.md              - Blog posts
_characters/*.md         - Characters
admin/index.html         - CMS interface
cms-loader.js            - Dynamic renderer
```

### Commands Hữu Ích (Git)

```bash
git status               # Check changes
git add .                # Stage all
git commit -m "message"  # Commit
git push                 # Push to GitHub
git pull                 # Pull latest
```

---

## 🎉 Hoàn Tất!

Giờ bạn đã có:

✅ Website live trên internet
✅ Admin panel để quản lý nội dung
✅ Auto-deploy khi publish
✅ Version control với Git
✅ Miễn phí hoàn toàn (Netlify Free tier)

**Next Steps:**

1. Tạo thêm blog posts
2. Thêm nhân vật mới
3. Upload ảnh của riêng bạn
4. Customize design trong `style.css`
5. Share website với bạn bè!

---

**紙魂館 • 願紙上魂魄永不滅**

*Chúc bạn viết lách vui vẻ!* 🦋
