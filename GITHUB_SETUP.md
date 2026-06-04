# 📤 Panduan Upload Career Tracker ke GitHub

## 📋 Checklist Sebelum Upload

### 1. Buat Repository di GitHub
- [ ] Kunjungi https://github.com/new
- [ ] Beri nama: `career-tracker`
- [ ] Deskripsi: "A desktop app for tracking job applications"
- [ ] Pilih **Public** (jika ingin showcase)
- [ ] Jangan initialize dengan README (kita sudah punya)
- [ ] Klik "Create Repository"

### 2. Setup Git Lokal

```bash
# Initialize git (jika belum ada)
git init

# Add remote repository
git remote add origin https://github.com/yourusername/career-tracker.git
git branch -M main

# Add semua file
git add .

# First commit
git commit -m "Initial commit: Career Tracker desktop app"

# Push ke GitHub
git push -u origin main
```

## 📁 File & Folder yang WAJIB Diupload

### Core Project Files
- ✅ `src/` - Frontend source code
- ✅ `src-tauri/` - Backend Rust code
- ✅ `public/` - Static assets
- ✅ `package.json` - Frontend dependencies
- ✅ `tsconfig.json` - TypeScript config
- ✅ `tsconfig.node.json` - Node TypeScript config
- ✅ `vite.config.ts` - Vite configuration
- ✅ `index.html` - HTML entry point
- ✅ `README.md` - Project documentation
- ✅ `.gitignore` - Git ignore rules
- ✅ `.env.example` - Environment template (jika ada)

### Documentation
- ✅ `GITHUB_SETUP.md` - File ini
- ✅ `LICENSE` - License file (recommend MIT)
- ✅ `CONTRIBUTING.md` - Contributing guidelines (optional)

## 📁 File & Folder yang HARUS DIABAIKAN (.gitignore)

### Penting: Buat/Update .gitignore

```plaintext
# Dependencies
node_modules/
/.npm

# Production builds
/dist/
/build/

# Rust/Cargo
target/
Cargo.lock
**/*.rs.bk

# Environment
.env
.env.local
.env.*.local

# IDE
.vscode/
.idea/
*.swp
*.swo
*~
.DS_Store
*.iml

# OS
Thumbs.db
.DS_Store

# Build artifacts
*.dmg
*.exe
*.msi
*.app/
dist-ssr/

# Database (local development)
src-tauri/career-tracker.db
*.db-shm
*.db-wal

# Tauri
src-tauri/target/

# Logs
logs/
*.log
npm-debug.log*

# Cache
.cache/
.eslintcache

# Testing
coverage/
```

**Cara membuat/update:**
```bash
# Buka atau buat file .gitignore di root folder
# Copy-paste content di atas
# Save file
```

## 🚀 Langkah-Langkah Upload

### Step 1: Persiapan Repository Lokal
```bash
cd d:\career-tracker

# Check status
git status

# Add all files (except yang di .gitignore)
git add .

# Verify files
git status
```

### Step 2: Cek Ukuran Repository
```bash
# Clean build artifacts sebelum commit
npm run tauri build  # (skip jika sudah)

# Hapus folder target untuk reduce size
Remove-Item -Recurse src-tauri\target\

# Jika sudah di-track, remove dari git
git rm -r --cached src-tauri/target
```

### Step 3: First Commit
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

git commit -m "Initial commit: Career Tracker desktop application

- React + TypeScript frontend with Vite
- Tauri desktop framework with Rust backend
- SQLite database for data persistence
- Job applications tracking system"
```

### Step 4: Push ke GitHub
```bash
git remote add origin https://github.com/yourusername/career-tracker.git
git branch -M main
git push -u origin main
```

## 📊 Repository Structure di GitHub

Setelah upload, structure akan terlihat:
```
career-tracker/
├── src/
├── src-tauri/
├── public/
├── package.json
├── tsconfig.json
├── vite.config.ts
├── index.html
├── README.md
├── GITHUB_SETUP.md (optional)
├── LICENSE
├── .gitignore
└── .github/ (optional - untuk CI/CD)
```

## ⚙️ Setup GitHub Pages (Optional)

Jika ingin showcase landing page:

### 1. Create Landing Page
```bash
# Buat docs folder
mkdir docs
# Create index.html di docs/ untuk showcase
```

### 2. Enable GitHub Pages
- Settings → Pages
- Source: Deploy from a branch
- Branch: main
- Folder: /docs
- Save

## 🔐 Security Checklist

- [ ] Tidak ada API keys di code
- [ ] Tidak ada passwords di code
- [ ] Database lokal tidak di-commit
- [ ] `node_modules/` tidak di-commit
- [ ] `target/` (Rust build) tidak di-commit
- [ ] `.env` files tidak di-commit (hanya `.env.example`)

## 🎨 Tambahan: Membuat Profile Menarik

### README Profile (.github/README.md)
```markdown
# 👋 Hi, I'm [Your Name]

## 🚀 Featured Project: Career Tracker

A powerful desktop application for managing job applications...

[Link ke project]
```

### Add Badges ke README
```markdown
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Tauri](https://img.shields.io/badge/Tauri-24292E?style=for-the-badge&logo=tauri&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?style=for-the-badge&logo=sqlite&logoColor=white)
```

## 📝 File-File Tambahan untuk GitHub

### 1. LICENSE (MIT License)
```bash
# Copy MIT license template
# Atau generate di https://choosealicense.com/
```

### 2. CONTRIBUTING.md
```bash
# Buat file untuk guidelines kontribusi
```

### 3. CHANGELOG.md
```bash
# Track semua perubahan versi
```

## 🔄 Workflow Setelah Upload

### Push Changes
```bash
git add .
git commit -m "Description of changes"
git push origin main
```

### Create Release
- GitHub → Releases → Draft New Release
- Tag: v0.1.0
- Title: Career Tracker v0.1.0
- Description: Features & changes
- Publish

## 📈 Tips Agar Repository Popular

1. **Dokumentasi yang Baik**: ✅ Sudah ada di README
2. **Clear Commit Messages**: Gunakan format yang konsisten
3. **Add GitHub Topics**: 
   - Klik Settings → Topics
   - Tambahkan: `desktop-app`, `job-tracker`, `tauri`, `react`, `rust`
4. **Add License**: MIT / Apache 2.0 recommended
5. **Active Development**: Commit secara teratur
6. **Responsive to Issues**: Reply issues dengan cepat

## 🚨 Troubleshooting

### Error: "fatal: remote origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/yourusername/career-tracker.git
```

### Error: "Repository not found"
- Check username & repository name
- Verify repository sudah dibuat di GitHub

### Large file rejected
```bash
# Check file size
git ls-files -lS

# Remove large files
git rm --cached large_file
```

## ✅ Selesai!

Selamat! Repository Anda sudah online. 🎉

**Langkah selanjutnya:**
1. Monitor issues & PR
2. Maintain documentation
3. Update regularly
4. Engage dengan community

---

**Happy Coding!** 💻
