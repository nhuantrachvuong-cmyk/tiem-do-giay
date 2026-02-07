# ⚡ Quick Start Guide - 紙魂館 với Decap CMS

## 🎯 Mục Tiêu
Deploy website + CMS trong **30 phút**

---

## 📋 Checklist Trước Khi Bắt Đầu

- [ ] Tài khoản GitHub (đăng ký miễn phí tại github.com)
- [ ] Tài khoản Netlify (đăng ký miễn phí tại netlify.com)
- [ ] Tất cả files website đã download về máy

---

## 🚀 5 Bước Deploy

### 1️⃣ Upload lên GitHub (5 phút)

1. Tạo repository mới trên GitHub
2. Đặt tên: `chi-hon-quan`
3. Public, không tick "Add README"
4. Kéo thả tất cả files vào repository
5. Commit: "Initial commit"

### 2️⃣ Deploy với Netlify (3 phút)

1. Đăng nhập Netlify
2. "Add new site" → "Import from GitHub"
3. Chọn repository `chi-hon-quan`
4. Deploy settings: để trống tất cả
5. Click "Deploy site"

### 3️⃣ Kích Hoạt CMS (5 phút)

1. Trong Netlify → **Identity** → "Enable Identity"
2. Scroll xuống → **Git Gateway** → "Enable Git Gateway"
3. **Registration**: "Invite only"
4. **External providers**: bật "GitHub"
5. Save

### 4️⃣ Tạo Admin User (2 phút)

1. **Identity** tab → "Invite users"
2. Nhập email của bạn
3. Check email → click link
4. Tạo password → đăng nhập

### 5️⃣ Test CMS (5 phút)

1. Vào `https://your-site.netlify.app/admin`
2. Đăng nhập
3. Tạo 1 blog post test
4. Publish
5. Check website → bài mới xuất hiện ✅

---

## ✅ Done!

**Bạn đã có:**
- ✅ Website live
- ✅ Admin panel tại `/admin`
- ✅ Quản lý nội dung không cần code
- ✅ Auto-deploy khi publish

---

## 📖 Đọc Thêm

- Chi tiết đầy đủ: xem **DEPLOY_GUIDE.md**
- Troubleshooting: xem phần 10 trong DEPLOY_GUIDE.md
- Video tutorial: (sẽ cập nhật)

---

## 🆘 Cần Help?

**Lỗi thường gặp:**

❌ "Login failed"
→ Check Git Gateway đã enable chưa

❌ "Config error"
→ Validate YAML tại yamllint.com

❌ "Cannot upload image"
→ Tạo folder `assets/images/uploads/`

**Vẫn không được?**
→ Xem DEPLOY_GUIDE.md phần Troubleshooting (mục 10)

---

**紙魂館 • Chúc Bạn Deploy Thành Công!** 🦋
