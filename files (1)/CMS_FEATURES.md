# 🎨 Tính Năng Decap CMS - 紙魂館

## 📋 Tổng Quan

Website của bạn giờ có **hệ thống quản trị nội dung đầy đủ** (CMS) để quản lý:
- ✅ Blog posts
- ✅ Character profiles  
- ✅ Projects
- ✅ Settings
- ✅ Images

**Không cần chỉnh code thủ công nữa!**

---

## 🖥️ Admin Interface

### Truy Cập
```
URL: https://your-site.netlify.app/admin
Login: Email/Password hoặc GitHub OAuth
```

### Dashboard Layout

```
┌─────────────────────────────────────────┐
│  紙魂館 CMS                             │
├──────────┬──────────────────────────────┤
│ Sidebar  │  Content Area                │
│          │                              │
│ • Blog   │  [Edit Form / Preview]       │
│ • Chars  │                              │
│ • Proj   │  [Rich Text Editor]          │
│ • Settings│                             │
│          │  [Save] [Publish]            │
└──────────┴──────────────────────────────┘
```

---

## ✍️ Blog Posts

### Tạo Bài Mới

1. Click **"Blog Posts"** → **"New Blog Posts"**
2. Điền form:

| Field | Type | Mô Tả |
|-------|------|-------|
| **Tiêu Đề** | Text | Tiêu đề bài viết |
| **Ngày Đăng** | DateTime | Tự động = hôm nay |
| **Ảnh Đại Diện** | Image Upload | Banner ảnh |
| **Danh Mục** | Dropdown | Chọn: Truyện Ngắn, Worldbuilding, etc. |
| **Tags** | List | Nhấn Enter để thêm tag mới |
| **Mô Tả Ngắn** | Textarea | Excerpt cho preview |
| **Nội Dung** | Markdown | Editor đầy đủ |

### Markdown Editor

Toolbar bao gồm:
- **Bold**, *Italic*, ~~Strikethrough~~
- Headers (H1-H6)
- Lists (bullet, numbered)
- Links, Images
- Code blocks
- Quotes

### Preview Real-time

- Side-by-side view
- Styling giống website thật
- Update ngay khi gõ

### Publishing

- **Save**: Lưu draft (chưa public)
- **Set to Review**: Đánh dấu cần review
- **Publish**: Live ngay lập tức
- **Unpublish**: Ẩn khỏi website

---

## 🎭 Characters

### Tạo Nhân Vật

1. **"Nhân Vật"** → **"New Nhân Vật"**
2. Điền thông tin:

| Field | Example |
|-------|---------|
| Tên Tiếng Việt | Hồng Điệp |
| Tên Tiếng Trung | 紅蝶 |
| Danh Hiệu | Người Canh Giữ Linh Hồn |
| Ảnh | Upload portrait |
| Chữ Ấn Phong | 紅 |
| Vai Trò | Chủ Tiệm |
| Thuộc Tính | Âm • Hỏa |

### Traits (Tính Cách)

- Click **"Add Traits"**
- Nhập từ: "Bí Ẩn", "Lạnh Lùng"
- Max 5 traits

### Abilities (Năng Lực)

Format:
```yaml
- Tên: Triệu Hồi Bướm Đỏ
  Mô Tả: Điều khiển bướm giấy...
```

Thêm nhiều abilities bằng nút **"Add Ability"**

### Character Details

- **Tính Cách Chi Tiết**: Paragraph dài
- **Tiểu Sử**: Background story
- **Thứ Tự Hiển Thị**: 1, 2, 3... (số nhỏ = hiện trước)

---

## 📁 Projects

### Tạo Dự Án

| Field | Description |
|-------|-------------|
| Tên Dự Án (Việt) | Phố Ma |
| Tên Dự Án (Trung) | 魔街 |
| Tagline | Nơi ranh giới âm dương... |
| Banner | Upload image |
| Loại | Main / Sub Project |
| Tags | worldbuilding, lore, etc. |
| Tổng Quan | 2-3 câu mô tả |
| Nội Dung | Markdown chi tiết |

---

## 📸 Media Management

### Upload Images

1. Trong bất kỳ image field nào
2. Click **"Choose an image"**
3. **Upload** hoặc **Choose existing**
4. Ảnh tự động lưu vào `assets/images/uploads/`

### Image Library

- View tất cả ảnh đã upload
- Delete ảnh không dùng
- Copy URL để dùng trong markdown

### Best Practices

```
✅ Filename: descriptive-name.jpg
✅ Size: < 200KB
✅ Format: JPG (photos), PNG (graphics)
❌ Avoid: spaces in filename
❌ Avoid: special characters
```

---

## ⚙️ Settings

### Site Settings

Cập nhật thông tin chung:
- Tên website
- Tagline
- Description (SEO)
- Contact email

### About Page

Quản lý trang giới thiệu:
- Tên tác giả
- Ảnh profile
- Bio
- Social links

Tự động cập nhật `about.html` khi publish

---

## 🔄 Workflow

### Editorial Workflow

```
Draft → In Review → Ready → Published
```

1. **Draft**: Đang viết, chỉ mình bạn thấy
2. **In Review**: Sẵn sàng review (nếu làm team)
3. **Ready**: OK để publish
4. **Published**: Live trên website

### Auto Deploy

Khi click **Publish**:
1. CMS commit changes vào GitHub
2. GitHub trigger Netlify
3. Netlify rebuild website (2-3 phút)
4. Website tự động cập nhật

Monitor tại: Netlify → **Deploys** tab

---

## 🔍 Search & Filter

### Search

- Search bar ở trên: tìm theo title
- Case-insensitive
- Real-time results

### Filter

- Filter by category
- Filter by status (Draft/Published)
- Sort by date (newest/oldest)

---

## ✏️ Editing Tips

### Markdown Shortcuts

```markdown
# Header 1
## Header 2
**Bold text**
*Italic text*
[Link](url)
![Image](url)
- List item
1. Numbered list
> Quote
`code`
```

### Formatting

- Line breaks: 2 spaces + Enter
- Paragraphs: Empty line between
- Horizontal rule: `---`

### Special Characters

Tiếng Việt: ✅ Fully supported
中文: ✅ Fully supported
Emoji: 🦋 ✅ Supported

---

## 🚀 Advanced Features

### Collections

Đã config sẵn:
- **blog**: Blog posts
- **characters**: Nhân vật
- **projects**: Dự án
- **settings**: Site config

### Relations

Link giữa collections (future):
```yaml
- Nhân vật → Dự án
- Blog → Nhân vật
```

### Widgets

Available:
- String, Text, Number
- Boolean, DateTime
- Select, List
- Image, File
- Markdown, Code
- Relation, Object

---

## 📊 Content Status

### Visibility

| Status | User | Public |
|--------|------|--------|
| Draft | ✅ | ❌ |
| In Review | ✅ | ❌ |
| Ready | ✅ | ❌ |
| **Published** | ✅ | ✅ |

### Bulk Actions

- Select multiple posts
- Publish all
- Delete all
- Change status all

---

## 🔐 Security

### Access Control

- **Invite Only**: Chỉ bạn hoặc người được invite
- **GitHub OAuth**: Đăng nhập bằng GitHub
- **2FA**: Bật trong GitHub settings

### Permissions

Current setup: **Admin only**
Future: Role-based (Editor, Viewer)

---

## 💾 Backup & Version Control

### Auto Backup

Every change = Git commit
- Full history on GitHub
- Rollback bất kỳ lúc nào
- Compare versions

### Manual Backup

```bash
git clone https://github.com/username/chi-hon-quan.git
```

---

## 🎯 Quick Actions

| Action | Shortcut |
|--------|----------|
| Save | Ctrl/Cmd + S |
| Preview | Click "Preview" |
| Insert Image | Click image icon |
| Format Bold | Ctrl/Cmd + B |
| Format Italic | Ctrl/Cmd + I |

---

## 📱 Mobile Support

CMS works on:
- ✅ Desktop (best)
- ✅ Tablet (good)
- ⚠️ Mobile (limited - recommend desktop)

---

## 🐛 Common Issues

### "Cannot Save"
→ Check internet connection
→ Try logout/login

### "Image Upload Failed"
→ File too large (> 10MB)
→ Compress image first

### "Changes Not Showing"
→ Wait for Netlify deploy (2-3 min)
→ Clear browser cache

---

## 📚 Resources

- [Decap CMS Docs](https://decapcms.org/docs/)
- [Markdown Guide](https://www.markdownguide.org/)
- [Netlify Docs](https://docs.netlify.com/)

---

**紙魂館 CMS • Happy Writing!** ✍️🦋
