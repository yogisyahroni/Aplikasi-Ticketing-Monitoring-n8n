# Aplikasi Ticketing & Monitoring n8n

Aplikasi dashboard operasional terpusat yang dirancang untuk bekerja secara langsung dengan workflow n8n Anda. Tujuannya adalah memberikan visibilitas penuh terhadap alur "Broadcast Logistik" dan menyediakan sistem "Ticketing Customer Service" yang fungsional.

## Fitur

- Dashboard monitoring real-time
- Sistem ticketing terintegrasi
- Manajemen pengguna dengan peran (admin/agent)
- Integrasi dengan workflow n8n
- Monitoring broadcast logistik
- Real-time notifications
- UI responsif dan modern

## Prasyarat

- Node.js (versi 16 atau lebih baru)
- PostgreSQL
- npm atau yarn

## Instalasi

### 1. Clone Repository

```bash
git clone <url-repository>
cd Aplikasi-Ticketing-Monitoring-n8n
```

### 2. Instalasi Dependencies Backend

```bash
cd backend
npm install
```

### 3. Instalasi Dependencies Frontend

```bash
cd frontend
npm install
```

## Konfigurasi Database Supabase

### 1. Buat Proyek Supabase

1. Kunjungi [https://supabase.com](https://supabase.com) dan buat akun
2. Buat proyek baru
3. Catat kredensial database Anda:
   - Project URL
   - Project API Key (anon key)
   - Database connection string

### 2. Konfigurasi Database

1. Di panel Supabase, buka SQL Editor
2. Jalankan skema database dari file `backend/src/models/schema.sql`:

```sql
-- Copy dan paste konten dari backend/src/models/schema.sql ke SQL Editor Supabase
```

### 3. Konfigurasi Environment Variables

Di folder `backend`, buat file `.env`:

```env
# Database Configuration
DB_USER=postgres
DB_HOST=<your-supabase-project-name>.supabase.co
DB_NAME=postgres
DB_PASSWORD=<your-supabase-db-password>
DB_PORT=5432

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-change-in-production

# Server Configuration
PORT=3000
NODE_ENV=production
```

Sesuaikan nilai-nilai tersebut dengan kredensial Supabase Anda.

## Menjalankan Aplikasi

### 1. Jalankan Backend

```bash
cd backend
npm start
```

### 2. Jalankan Frontend (dalam terminal baru)

```bash
cd frontend
npm run dev
```

Aplikasi frontend akan berjalan di `http://localhost:3001` dan backend di `http://localhost:3000`.

## Deploy ke Production

### Deploy ke Vercel (Frontend)

1. Login ke Vercel:
   ```bash
   npm install -g vercel
   vercel login
   ```

2. Buat file `frontend/vercel.json`:
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "package.json",
         "use": "@vercel/static-build",
         "config": {
           "distDir": "dist"
         }
       }
     ],
     "routes": [
       {
         "src": "/(.*)",
         "dest": "/index.html"
       }
     ]
   }
   ```

3. Deploy:
   ```bash
   cd frontend
   vercel --prod
   ```

### Deploy ke Railway atau Render (Backend)

1. Buat akun di Railway.app atau Render.com
2. Hubungkan ke repository GitHub Anda
3. Tambahkan environment variables di dashboard deployment:
   ```env
   DB_USER=postgres
   DB_HOST=<your-supabase-project-name>.supabase.co
   DB_NAME=postgres
   DB_PASSWORD=<your-supabase-db-password>
   DB_PORT=5432
   JWT_SECRET=your-super-secret-jwt-key-change-in-production
   NODE_ENV=production
   PORT=3000
   ```
4. Tambahkan build command: `npm install`
5. Tambahkan start command: `npm start`

## Konfigurasi Integrasi n8n

Untuk mengintegrasikan workflow n8n Anda dengan aplikasi ini:

### 1. Broadcast Logs

Tambahkan node "HTTP Request" di akhir workflow broadcast Anda untuk mengirim data ke endpoint:

```http
POST /api/v1/broadcasts
Content-Type: application/json
{
  "tracking_number": "LOG2024...",
  "consignee_phone": "628...",
  "status": "success",
  "message_content": "Paket Anda...",
  "error_message": "error jika status failed"
}
```

### 2. Ticket Creation

Tambahkan node "HTTP Request" di workflow CS untuk membuat tiket otomatis ke endpoint:

```http
POST /api/v1/tickets
Content-Type: application/json
{
  "tracking_number": "LOG2024...",
  "subject": "Komplain Keterlambatan",
  "description": "Pelanggan membalas: 'Paket saya kok belum sampai?'",
  "priority": "high",
  "customer_phone": "628..."
}
```

## Struktur Proyek

```
Aplikasi-Ticketing-Monitoring-n8n/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── utils/
│   │   └── services/
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── utils/
│   └── package.json
└── README.md
```

## Environment Variables

### Backend (.env):

- `DB_USER` - Username database PostgreSQL
- `DB_HOST` - Host database (Supabase URL)
- `DB_NAME` - Nama database PostgreSQL
- `DB_PASSWORD` - Password database
- `DB_PORT` - Port database (biasanya 5432)
- `JWT_SECRET` - Secret key untuk JWT
- `PORT` - Port untuk server (default: 3000)
- `NODE_ENV` - Environment (development/production)

## Kontribusi

1. Fork repository
2. Buat branch fitur (`git checkout -b feature/amazing-feature`)
3. Commit perubahan (`git commit -m 'Add amazing feature'`)
4. Push ke branch (`git push origin feature/amazing-feature`)
5. Buat Pull Request

## Lisensi

MIT License - lihat file `LICENSE` untuk detail lebih lanjut.

## Dukungan

Jika Anda menemukan masalah atau memiliki pertanyaan, silakan buat issue di repository ini.