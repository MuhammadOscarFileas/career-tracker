# 📋 Career Tracker

Aplikasi desktop untuk melacak dan mengelola aplikasi pekerjaan Anda. Aplikasi ini membantu Anda mengorganisir data perusahaan, melacak status aplikasi, dan menganalisis proses pencarian kerja Anda dengan dashboard yang informatif.

## ✨ Fitur Utama

- **Dashboard**: Ringkasan statistik dan overview aplikasi pekerjaan Anda
- **Manajemen Perusahaan**: Tambah, edit, hapus data perusahaan dengan detail lengkap
- **Tracking Aplikasi**: Pantau status aplikasi pekerjaan (Applied, Rejected, Interview, dll)
- **Data Persistence**: Semua data disimpan secara lokal menggunakan SQLite
- **Export Data**: Export data aplikasi ke format Excel (XLSX)
- **User-Friendly Interface**: UI modern dengan Tailwind CSS

## 🛠️ Tech Stack

### Frontend
- **React** 19.1.0 - UI Framework
- **TypeScript** 5.8.3 - Type Safety
- **Vite** 7.0.4 - Build Tool
- **Tailwind CSS** 4.3.0 - Styling
- **React Router DOM** 7.16.0 - Routing
- **TanStack React Table** 8.21.3 - Data Table Management

### Desktop & Backend
- **Tauri** 2.0 - Desktop Framework
- **Rust** - Backend Language
- **SQLite** - Database

### Utilities
- **XLSX** 0.18.5 - Excel Export

## 📋 Persyaratan Sistem

- **Node.js** v16 atau lebih tinggi
- **Rust** 1.70 atau lebih tinggi (untuk development)
- **npm** atau **yarn**

### Setup Environment Rust
Jika belum menginstall Rust, kunjungi [https://rustup.rs/](https://rustup.rs/) dan ikuti instruksi.

## � Download & Instalasi

### Untuk User Biasa (No Development Required)

**Download executable (.exe) terbaru:**

1. **Option 1: Installer (Recommended)**
   - Download [Career Tracker Installer (MSI)](https://github.com/yourusername/career-tracker/releases)
   - Double-click file .msi
   - Ikuti installer wizard
   - Selesai! Aplikasi langsung bisa digunakan

2. **Option 2: Portable (No Installation)**
   - Download [Career Tracker Portable EXE](https://github.com/yourusername/career-tracker/releases)
   - Double-click file .exe
   - Aplikasi langsung running - tidak perlu install!
   - Bisa disimpan di USB drive

👉 **[Download Latest Release](https://github.com/yourusername/career-tracker/releases)** 👈

### Persyaratan Sistem (User)
- Windows 10 atau lebih tinggi
- 100MB free disk space
- Internet connection (untuk pertama kali setup database)

---

## 🚀 Quick Start (Untuk Developers)

### 1. Clone Repository
```bash
git clone https://github.com/yourusername/career-tracker.git
cd career-tracker
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Development Mode
Jalankan aplikasi dalam mode development:
```bash
npm run tauri dev
```

Perintah ini akan:
- Start Vite dev server di `http://localhost:1420`
- Build dan jalankan Tauri backend
- Hot reload saat ada perubahan kode

### 4. Build untuk Production (.exe)
```bash
npm run build
npm run tauri build
```

Setelah build selesai, file-file tersedia di `src-tauri/target/release/bundle/`:
- **MSI Installer**: `Career Tracker_0.1.0_x64_en-US.msi` (Recommended)
- **Portable EXE**: `career-tracker.exe` (No installation needed)

👉 **[Lihat Panduan Distribusi](DISTRIBUTION.md)** untuk cara share executable ke users

## 📁 Struktur Project

```
career-tracker/
├── src/                          # Frontend source
│   ├── components/              # React components
│   │   └── Sidebar.tsx         # Navigation sidebar
│   ├── pages/                   # Page components
│   │   ├── DashboardPage.tsx   # Dashboard view
│   │   ├── CompaniesPage.tsx   # Companies management
│   │   └── ApplicationsPage.tsx # Applications tracking
│   ├── db/                      # Database layer
│   │   ├── applications.repository.ts
│   │   ├── companies.repository.ts
│   │   └── database.ts
│   ├── hooks/                   # Custom React hooks
│   │   ├── useApplications.ts
│   │   └── useCompanies.ts
│   ├── types/                   # TypeScript types
│   │   └── company.ts
│   ├── assets/                  # Static assets
│   ├── App.tsx                  # Main App component
│   ├── main.tsx                 # Entry point
│   └── App.css, index.css       # Styles
├── src-tauri/                   # Rust/Tauri backend
│   ├── src/
│   │   ├── main.rs             # Tauri main file
│   │   └── lib.rs              # Tauri library
│   ├── migrations/
│   │   └── 001_init.sql        # Database migrations
│   ├── capabilities/            # Tauri capabilities
│   ├── icons/                   # App icons
│   ├── Cargo.toml              # Rust dependencies
│   ├── tauri.conf.json         # Tauri configuration
│   └── build.rs                # Build script
├── public/                      # Static public assets
├── index.html                   # HTML template
├── package.json                 # Frontend dependencies
├── tsconfig.json               # TypeScript config
├── vite.config.ts              # Vite config
└── README.md                    # This file
```

## 🗄️ Database Schema

Aplikasi menggunakan SQLite dengan skema berikut:

### Tables
- **companies**: Menyimpan informasi perusahaan
  - id, name, industry, location, website, contact_email, notes

- **applications**: Menyimpan data aplikasi pekerjaan
  - id, company_id, position, status, applied_date, notes

Lihat `src-tauri/migrations/001_init.sql` untuk detail lengkap.

## 🔧 Development Commands

```bash
# Start dev server
npm run dev

# Tauri development
npm run tauri dev

# Build frontend
npm run build

# Preview production build
npm run preview

# Full Tauri build untuk production
npm run tauri build
```

## 💾 Database Management

Database SQLite disimpan secara lokal di:
- **Windows**: `%APPDATA%/career-tracker/career-tracker.db`
- **macOS**: `~/Library/Application Support/career-tracker/career-tracker.db`
- **Linux**: `~/.local/share/career-tracker/career-tracker.db`

## 📝 Environment Variables

Tidak ada environment variables yang diperlukan untuk menjalankan aplikasi di development mode.

## 🐛 Troubleshooting

### Port 1420 sudah digunakan
Ubah port di `vite.config.ts`:
```typescript
server: {
  port: 3000 // Ganti dengan port yang tidak digunakan
}
```

### Error saat build Rust
1. Pastikan Rust terinstall: `rustc --version`
2. Update Rust: `rustup update`
3. Clean cache: `cargo clean`

### Database errors
1. Hapus database lama di folder AppData
2. Jalankan aplikasi kembali (database akan dibuat otomatis)

## 📦 Distribution

### Cara Share Aplikasi ke Users

Setelah build production, ada 2 opsi distribusi:

**1. GitHub Releases (Recommended)**
- Upload .exe ke GitHub Releases
- Users tinggal download & run
- Professional & version-controlled
- Link: `https://github.com/yourusername/career-tracker/releases`

**2. Cloud Storage**
- Upload ke Google Drive, OneDrive, dll
- Share link ke users

### File Output setelah Build
```
src-tauri/target/release/bundle/
├── msi/
│   └── Career Tracker_0.1.0_x64_en-US.msi  ← Installer
├── nsis/
│   └── Career Tracker_0.1.0_x64-setup.exe  ← Setup
└── ../release/
    └── career-tracker.exe                   ← Portable
```

👉 **[Panduan Distribusi Lengkap](DISTRIBUTION.md)** - Step-by-step cara release & share aplikasi

## 🤝 Contributing

Kontribusi dipersilakan! Silakan:
1. Fork repository
2. Buat branch fitur (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Buat Pull Request

## 📄 License

Project ini menggunakan lisensi MIT. Lihat file `LICENSE` untuk detail.

## 👤 Author

- **Oscar** - Initial work

## 📞 Support

Jika ada pertanyaan atau issue, silakan buka GitHub Issues atau hubungi melalui email.

---

**Happy Job Hunting!** 🎯
