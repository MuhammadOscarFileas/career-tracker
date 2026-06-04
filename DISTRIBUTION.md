# 📦 Distribusi Career Tracker (.exe) - Panduan Lengkap

## 🎯 Overview

Setelah build, aplikasi Career Tracker akan menghasilkan **executable (.exe)** file yang bisa langsung dijalankan user tanpa perlu install dependencies atau menjalankan code.

---

## 🔨 Cara Build untuk Production

### Step 1: Build Frontend & Backend
```bash
cd d:\career-tracker

# Build frontend (React)
npm run build

# Build Tauri (menghasilkan .exe)
npm run tauri build
```

### Step 2: Tunggu Build Selesai
Build process ini akan:
- Compile React code ke JavaScript
- Compile Rust backend
- Bundle semua dependencies
- Create installer & portable executable
- **Waktu:** ~5-10 menit (first time lebih lama)

### Step 3: Locate .exe Files
Setelah build selesai, file-file akan berada di:

```
src-tauri/target/release/bundle/
├── msi/
│   └── Career Tracker_0.1.0_x64_en-US.msi  ← Installer (recommended)
├── nsis/
│   └── Career Tracker_0.1.0_x64-setup.exe  ← Setup installer
└── nsis/
    └── Career Tracker_0.1.0_x64_en-US.msi.zip
```

**Atau executable langsung di:**
```
src-tauri/target/release/
└── career-tracker.exe  ← Portable executable
```

---

## 📥 Opsi Distribusi

### Opsi 1: GitHub Releases (Recommended ⭐)

Paling mudah dan professional. Users tinggal download dari GitHub.

#### A. Buat GitHub Release
```
1. Go ke https://github.com/yourusername/career-tracker
2. Klik "Releases" → "Draft a new release"
3. Tag: v0.1.0
4. Release title: "Career Tracker v0.1.0"
5. Description: List fitur & changelog
6. Upload files:
   - Career Tracker_0.1.0_x64_en-US.msi (Installer)
   - career-tracker.exe (Portable)
7. Publish Release
```

#### B. Download Link untuk Users
```
https://github.com/yourusername/career-tracker/releases/latest
```

**Keuntungan:**
- ✅ Gratis & reliable
- ✅ Auto-update bisa di-setup
- ✅ Professional
- ✅ Version control
- ✅ User bisa lihat release notes

---

### Opsi 2: Website Sendiri

Jika punya website/blog, host executable di sana.

```html
<a href="/downloads/career-tracker-0.1.0.exe">
  Download Career Tracker v0.1.0
</a>
```

**Keuntungan:**
- Kontrol penuh
- Custom branding

**Kekurangan:**
- Perlu hosting
- Lebih complex

---

### Opsi 3: Cloud Storage (Google Drive, OneDrive)

Quick & easy untuk sharing.

```
1. Upload .msi ke Google Drive
2. Share link
3. Bagikan ke users
```

**Keuntungan:**
- Gratis
- Cepat

**Kekurangan:**
- Tidak professional
- Hard to track downloads
- Download limits

---

## 📊 Jenis File yang Dihasilkan

### 1. MSI Installer (Recommended)
- **Nama:** `Career Tracker_0.1.0_x64_en-US.msi`
- **Size:** ~50-100MB
- **Kelebihan:**
  - Professional
  - User-friendly installer
  - Auto-detect install location
  - Start menu shortcut
  - Uninstall via Control Panel
- **Cocok untuk:** Distribusi resmi

### 2. NSIS Setup EXE
- **Nama:** `Career Tracker_0.1.0_x64-setup.exe`
- **Size:** ~50-100MB
- **Kelebihan:**
  - Similar to MSI
  - Single file
- **Cocok untuk:** Windows standard

### 3. Portable EXE
- **Nama:** `career-tracker.exe`
- **Size:** ~80-120MB
- **Kelebihan:**
  - Langsung bisa dijalankan
  - Tidak perlu install
  - Bisa copy ke USB drive
- **Kekurangan:**
  - Tidak ada uninstall
  - Tidak ada shortcuts
- **Cocok untuk:** Power users, portable usage

---

## 🚀 Workflow Distribusi (Step-by-Step)

### Setup Awal (Sekali saja)
```bash
# 1. Make sure sudah push ke GitHub
cd d:\career-tracker
git push

# 2. Create GitHub account (jika belum)
# https://github.com

# 3. Create repository "career-tracker" (jika belum)
```

### Setiap Release Baru

```bash
# 1. Update version di tauri.conf.json
# "version": "0.1.0" → "0.2.0"

# 2. Build untuk production
npm run build
npm run tauri build

# 3. Upload ke GitHub Releases
#    a. Go to https://github.com/yourusername/career-tracker/releases
#    b. Draft new release
#    c. Upload file dari src-tauri/target/release/bundle/msi/
#    d. Publish

# 4. Share link:
# https://github.com/yourusername/career-tracker/releases/latest
```

---

## 📋 User Instructions (Apa yang diberikan ke user)

### Untuk MSI Installer:
```
1. Download Career Tracker_0.1.0_x64_en-US.msi
2. Double-click file .msi
3. Ikuti installer wizard
4. Selesai! Aplikasi siap digunakan
```

### Untuk Portable EXE:
```
1. Download career-tracker.exe
2. Double-click untuk menjalankan
3. Selesai! (Tidak perlu install)
4. Optional: Copy ke folder yang permanent
```

---

## 📝 README Update untuk Download Section

Saya akan update README dengan section download:

```markdown
## 📥 Download

### Latest Version: v0.1.0

**Option 1: Installer (Recommended)**
- [Download MSI Installer](https://github.com/yourusername/career-tracker/releases/download/v0.1.0/Career.Tracker_0.1.0_x64_en-US.msi)
- Just double-click and follow installer
- Auto updates available

**Option 2: Portable (No Installation)**
- [Download Portable EXE](https://github.com/yourusername/career-tracker/releases/download/v0.1.0/career-tracker.exe)
- Run directly, no installation needed
- Can be copied to USB drive

All downloads available at [Releases](https://github.com/yourusername/career-tracker/releases)
```

---

## 🔒 File Size Management

Jika file terlalu besar, bisa optimize:

```bash
# 1. Strip debugging symbols
# Edit Cargo.toml di src-tauri/

[profile.release]
lto = true
opt-level = 3
strip = true  # Add this line
```

Hasil: Bisa kurang hingga 20-30%

---

## 🔄 Auto-Update (Advanced)

Tauri punya built-in updater. Untuk enable:

```json
{
  "updater": {
    "active": true,
    "endpoints": [
      "https://updates.example.com/{{target}}/{{current_version}}"
    ],
    "dialog": true,
    "pubkey": "your_public_key"
  }
}
```

Ini advanced feature, bisa setup nanti kalau perlu.

---

## 📊 Distribution Checklist

Sebelum release:

- [ ] Version updated di tauri.conf.json
- [ ] README updated dengan download link
- [ ] Build sukses tanpa error
- [ ] Test .exe berjalan dengan baik
- [ ] GitHub Release dibuat
- [ ] Release notes lengkap
- [ ] Download link accessible

---

## 🎯 Rekomendasi untuk Career Tracker

1. **Setup GitHub Release** (1 kali setup)
   - Create repository jika belum
   - Enable GitHub Pages untuk landing page

2. **Build & Release v0.1.0**
   ```bash
   npm run build
   npm run tauri build
   # Upload ke GitHub Releases
   ```

3. **Share Download Link**
   ```
   https://github.com/yourusername/career-tracker/releases
   ```

4. **User tinggal download & run!** ✨

---

## ✅ Summary

| User Experience | Cara |
|-----------------|------|
| User cari aplikasi | Google: "Career Tracker" |
| User ketemu repository | GitHub search results |
| User klik Releases | Downloads langsung |
| User download .exe | Click download button |
| User jalankan | Double-click .exe |
| Aplikasi installed | Selesai! 🎉 |

---

## 🆘 Troubleshooting

### Problem: Build gagal
```bash
# Clean cache
cargo clean

# Update Rust
rustup update

# Try again
npm run tauri build
```

### Problem: File .exe tidak berjalan
- Check Windows Defender / Antivirus (false positive)
- Ensure Windows 10+ (Tauri requirement)
- Try portable version first

### Problem: File terlalu besar
- Enable LTO dan strip dalam Cargo.toml
- Reduce dependencies
- Use prebuilt binaries

---

**Sekarang user Anda bisa download & jalankan aplikasi dengan mudah! 🚀**

Apakah ada pertanyaan tentang distribution atau build process?
