# 🚀 Workflow: Dari Development Ke User Download

## 📊 Alur Singkat

```
Develop (npm run tauri dev)
    ↓
Test aplikasi
    ↓
Build production (npm run tauri build)  ← Menghasilkan .exe & .msi
    ↓
Upload ke GitHub Releases
    ↓
Users download dari GitHub
    ↓
Users double-click .exe → Aplikasi running! ✨
```

---

## 🔧 Step-by-Step Workflow

### 1️⃣ Development Phase
```bash
cd d:\career-tracker

# Develop aplikasi
npm run tauri dev

# Test fitur
# ... pakai aplikasi, cek bugs, dll

# Commit ke GitHub
git add .
git commit -m "Add feature X"
git push origin main
```

### 2️⃣ Build Production
```bash
# Pastikan di folder root career-tracker
cd d:\career-tracker

# Build frontend & backend
npm run build
npm run tauri build

# Tunggu ~5-10 menit...
# ✅ Build complete!
```

### 3️⃣ Hasilnya: .exe & .msi
Build akan generate di: `src-tauri/target/release/bundle/`

```
File yang berguna untuk distribute:
├── msi/Career Tracker_0.1.0_x64_en-US.msi  ← Installer (use this!)
└── ../release/career-tracker.exe             ← Portable (optional)
```

### 4️⃣ Upload ke GitHub Releases

**Cara:1 Manual (Recommended)**
```
1. Buka GitHub: https://github.com/yourusername/career-tracker
2. Klik "Releases" (di sidebar)
3. Klik "Draft a new release"
4. Tag: v0.1.0
5. Title: "Career Tracker v0.1.0 - Initial Release"
6. Description:
   - Fitur utama apa aja
   - Bug fixes
   - Known issues (jika ada)
7. Upload files:
   - Drag & drop: Career Tracker_0.1.0_x64_en-US.msi
   - (optional) career-tracker.exe
8. Publish Release
```

**Cara 2: Via PowerShell (Advanced)**
```powershell
# Install GitHub CLI
choco install gh

# Login
gh auth login

# Create release
gh release create v0.1.0 `
  src-tauri/target/release/bundle/msi/Career*.msi `
  --title "Career Tracker v0.1.0"
```

### 5️⃣ Share Download Link ke Users

```
Share link ini ke users:
https://github.com/yourusername/career-tracker/releases/latest

Atau langsung specific version:
https://github.com/yourusername/career-tracker/releases/v0.1.0
```

---

## 📥 User-Side: Cara Install

User akan:

```
1. Klik link: https://github.com/yourusername/career-tracker/releases
2. Download: Career Tracker_0.1.0_x64_en-US.msi
3. Double-click .msi file
4. Ikuti wizard installer
5. Selesai! Aplikasi installed ✨
```

---

## 🔄 Update Release Baru

Setiap kali ada fitur/update baru:

```bash
# 1. Update version di tauri.conf.json
# "version": "0.1.0" → "0.1.1"

# 2. Develop & test
npm run tauri dev
# ... test features ...

# 3. Commit ke GitHub
git add .
git commit -m "v0.1.1: Add feature Y"
git push origin main

# 4. Build production
npm run build
npm run tauri build

# 5. Create new GitHub release
# Upload file baru ke GitHub Releases
# Tag: v0.1.1

# 6. Share new link ke users!
```

---

## 📋 Quick Commands Reference

```bash
# Development
npm run tauri dev

# Build for production
npm run build
npm run tauri build

# Clean cache (jika ada issue)
cargo clean

# Update Rust
rustup update
```

---

## 🎯 Current Status

**For Career Tracker:**

| Step | Status | Command |
|------|--------|---------|
| ✅ Development Ready | Ready | `npm run tauri dev` |
| ✅ GitHub Setup | Ready | `git push` |
| 📋 Build Production | Next | `npm run tauri build` |
| 📋 Create Release | Next | GitHub UI / gh CLI |
| 📋 Share to Users | Next | GitHub Releases link |

---

## 📝 Checklist Sebelum Release

- [ ] Tested aplikasi dengan npm run tauri dev
- [ ] Semua fitur berjalan dengan baik
- [ ] Tidak ada console errors
- [ ] Database berfungsi normal
- [ ] UI responsive & user-friendly
- [ ] Commit & push ke GitHub
- [ ] Version bumped di tauri.conf.json
- [ ] Build sukses: `npm run tauri build`
- [ ] Files ada di src-tauri/target/release/bundle/
- [ ] GitHub release dibuat & published
- [ ] Download link shared ke users

---

## 🆘 Common Issues During Build

### Issue: Build gagal
```bash
# Solution 1: Clean cache
cargo clean
npm run tauri build

# Solution 2: Update Rust
rustup update
npm run tauri build

# Solution 3: Check Node version
node --version  # Should be v16+
npm --version   # Should be v7+
```

### Issue: Build terlalu lambat
- First build akan lebih lambat (~10-15 menit)
- Subsequent builds lebih cepat (~2-5 menit)
- SSD lebih cepat dari HDD

### Issue: File .exe tidak berjalan
- Check Windows Defender (block .exe?)
- Try portable version: `career-tracker.exe`
- Ensure Windows 10+

---

## 💡 Tips

1. **Automate Release?**
   - Setup GitHub Actions (advanced)
   - Auto-build on git push
   - Auto-create releases

2. **Track Downloads?**
   - Use analytics library
   - Or just check GitHub release download counts

3. **Beta Testing?**
   - Create pre-release di GitHub
   - Share dengan testers dulu
   - Get feedback sebelum full release

---

## ✅ Summary

```
1. Development: npm run tauri dev
   ↓
2. Finalize: git push to GitHub
   ↓
3. Build: npm run tauri build (generate .exe & .msi)
   ↓
4. Release: GitHub Releases (upload .msi)
   ↓
5. Share: Send GitHub release link to users
   ↓
6. Users: Download .msi → Double-click → Running! 🎉
```

---

**Next steps:**
1. Finish development
2. Run: `npm run tauri build`
3. Upload hasil ke GitHub Releases
4. Share link ke users!

Good luck! 🚀
