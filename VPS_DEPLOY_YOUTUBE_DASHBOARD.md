# Panduan Deploy YouTube Dashboard ke VPS (2GB RAM / 2 vCPU)

Panduan ini untuk project Next.js di repo ini agar bisa online di VPS, aman untuk spek kecil, dan siap integrasi YouTube API.

## 0) Gambaran arsitektur

- App: Next.js (production mode)
- Process manager: PM2
- Reverse proxy: Nginx
- SSL: Let's Encrypt (certbot)
- Domain: opsional tapi sangat direkomendasikan

## 1) Persiapan VPS (Ubuntu 22.04/24.04)

> Jalankan semua command sebagai user dengan akses `sudo`.

### 1.1 Update paket

```bash
sudo apt update && sudo apt upgrade -y
sudo apt install -y curl git ufw nginx
```

### 1.2 Install Node.js LTS (Node 22)

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs
node -v
npm -v
```

### 1.3 Install PM2

```bash
sudo npm install -g pm2
pm2 -v
```

### 1.4 Tambah swap 2GB (wajib untuk VPS 2GB saat build)

```bash
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
free -h
```

## 2) Clone project & install dependency

```bash
cd /var/www
sudo mkdir -p neo
sudo chown -R $USER:$USER /var/www/neo
cd /var/www/neo
git clone <URL_REPO_KAMU> .
```

### 2.1 Install package

```bash
npm install
```

### 2.2 Build production

```bash
npm run build
```

Jika build gagal karena memori:

```bash
NODE_OPTIONS="--max-old-space-size=1024" npm run build
```

## 3) Jalankan app dengan PM2

```bash
cd /var/www/neo
pm2 start npm --name neo-dashboard -- start
pm2 save
pm2 startup
```

Cek status/log:

```bash
pm2 status
pm2 logs neo-dashboard --lines 100
```

Akses sementara (tanpa domain) lewat:

- `http://IP_VPS:3000`

## 4) Setup firewall

```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
sudo ufw status
```

## 5) Pasang Nginx reverse proxy

Buat config:

```bash
sudo nano /etc/nginx/sites-available/neo-dashboard
```

Isi:

```nginx
server {
    listen 80;
    server_name dashboard.domainkamu.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Aktifkan config:

```bash
sudo ln -s /etc/nginx/sites-available/neo-dashboard /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

## 6) Pasang SSL Let's Encrypt

Pastikan DNS A record domain mengarah ke IP VPS, lalu:

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d dashboard.domainkamu.com
```

Tes renew otomatis:

```bash
sudo certbot renew --dry-run
```

## 7) Integrasi YouTube API (agar data dashboard real, bukan dummy)

### 7.1 Google Cloud

1. Buat project di Google Cloud Console.
2. Enable API:
   - YouTube Data API v3
   - YouTube Analytics API
3. Buat OAuth Consent Screen.
4. Buat OAuth Client ID (Web application).
5. Tambahkan redirect URI sesuai domain app.

### 7.2 Environment variables di VPS

Buat file `.env.local` di `/var/www/neo`:

```bash
nano /var/www/neo/.env.local
```

Contoh minimal:

```env
GOOGLE_CLIENT_ID=...
GOOGLE_CLIENT_SECRET=...
GOOGLE_REDIRECT_URI=https://dashboard.domainkamu.com/api/auth/youtube/callback
YOUTUBE_REFRESH_TOKEN=...
```

Lalu restart app:

```bash
pm2 restart neo-dashboard
```

## 8) Operasional harian

### Deploy update dari Git

```bash
cd /var/www/neo
git pull origin main
npm install
npm run build
pm2 restart neo-dashboard
```

### Cek kesehatan service

```bash
pm2 status
pm2 logs neo-dashboard --lines 100
sudo systemctl status nginx
```

## 9) Checklist cepat jika tidak bisa diakses

1. PM2 running? `pm2 status`
2. App jalan di port 3000? `ss -tulpn | rg 3000`
3. Nginx valid? `sudo nginx -t`
4. DNS sudah benar ke IP VPS?
5. Firewall UFW sudah buka 80/443?

## 10) Rekomendasi aman untuk spek 2GB

- Hindari banyak proses Node sekaligus.
- Jangan jalankan build berkali-kali di jam trafik tinggi.
- Pakai swap (minimal 2GB).
- Gunakan 1 instance PM2 dulu.
- Pantau RAM/CPU:

```bash
free -h
htop
```

---

Kalau kamu mau, langkah berikutnya adalah saya bantu bikin **template endpoint YouTube API** di project ini (`/api/auth` dan `/api/youtube/stats`) supaya dashboard langsung bisa consume data real.
