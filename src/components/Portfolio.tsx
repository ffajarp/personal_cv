"use client"

import { motion, AnimatePresence } from "framer-motion"
import { useState } from "react"
import { FileText, BarChart3, Workflow, Database, Users, ExternalLink, Play, ChevronLeft, ChevronRight, Copy, Check } from "lucide-react"

// Portfolio Item Type
type PortfolioItem = {
  id: number
  title: string
  category: "Documentation" | "Data Analyst" | "System Analyst" | "Database SQL" | "Change Management" | "Website Development"
  description: string
  date: string
  client?: string
  previewType: "pdf" | "youtube" | "images" | "code" | "gallery"
  previewData: {
    pdfUrl?: string
    videoId?: string
    thumbnail?: string
    images?: string[]
    code?: string
  }
  tools?: string[]
  productionUrl?: string
  pageDescriptions?: {
    [key: string]: string
  }
}

// Dummy Data
const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "BRD Sistem Manajemen Garment",
    category: "Documentation",
    description: "Dokumentasi requirement pembuatan sebuah website pengelolaan bisnis garment",
    date: "Maret 2026",
    client: "INTERNAL",
    previewType: "pdf",
    previewData: {
      pdfUrl: "/porto/brd.pdf",
      thumbnail: "/web/home_user.png"
    },
    tools: ["MS Word, Canva"]
  },
  {
      id: 2,
      title: "Tools Rekonsiliasi Data",
      category: "System Analyst",
      description: "Tools sederhana untuk membandingkan dua dataset dan otomatis mendeteksi data yang tidak cocok atau hilang. Dibuat untuk mempermudah pekerjaan rekonsiliasi manual yang biasanya memakan waktu lama.",
      date: "Mei 2026",
      client: "Project Internal",
      previewType: "images",
      previewData: {
        images: ["/porto/tools.png","/porto/tools2.png","/porto/tools3.png","/porto/tools4.png"]
      },
      tools: ["AI", "Excel"]
    },
  {
    id: 21,
    title: "Dashboard Pembayaran Pajak Daerah",
    category: "Data Analyst",
    description: "Dashboard interaktif untuk monitoring dan analisis pembayaran pajak daerah. Menampilkan visualisasi data transaksi, trend pembayaran, dan performa per wilayah yang membantu pengambilan keputusan. Project ini menunjukkan proses ETL lengkap: Extract data dari database, Transform pakai SQL untuk cleaning dan aggregasi data, lalu Load ke Power BI untuk visualisasi dengan filter yang dinamis. Data yang digunakan adalah dummy data untuk keperluan latihan skill.",
    date: "September 2026",
    client: "Project Skill Development",
    previewType: "pdf",
    previewData: {
      pdfUrl: "/dashboardBI.pdf"
    },
    tools: ["Power BI", "SQL Server", "DAX", "ETL Process"]
  },
  {
    id: 3,
    title: "Website Manajemen Garment",
    category: "Website Development",
    description: "Aplikasi web full-stack untuk bisnis garment printing dengan fitur e-commerce lengkap, manajemen produksi, dan otomasi workflow. Mencakup sistem order online, tracking produksi, kalkulasi biaya, hingga dashboard admin untuk monitoring bisnis secara real-time.",
    date: "April 2026",
    client: "Project Internal",
    previewType: "images",
    previewData: {
      images: [
        "/web/home_user.png",
        "/web/login_user.png",
        "/web/register_user.png",
        "/web/shop_user.png",
        "/web/cart_user.png",
        "/web/checout_user.png",
        "/web/pesanan_user.png",
        "/web/service_user.png",
        "/web/dash_admin.png",
        "/web/canban_admin.png",
        "/web/order_admin.png",
        "/web/usermanage_admin_admin.png",
        "/web/diskon_admin.png",
        "/web/manual_order.png",
        "/web/manual_payment.png",
        "/web/homepage_setting_admin.png",
        "/web/workflow_production_admin.png",
        "/web/eksternal vendor_admin.png",
        "/web/dtf kalkilator_admin.png",
        "/web/kalkulator bahan_admin.png"
      ]
    },
    tools: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Prisma ORM"]
  },
  {
    id: 31,
    title: "Company Profile - Azka Sinergi Andalan",
    category: "Website Development",
    description: "Website company profile untuk PT Azka Sinergi Andalan dengan fitur landing page yang menarik, showcase portfolio, katalog layanan, testimoni klien, contact form, dan dashboard admin untuk kelola konten website secara mandiri.",
    date: "Desember 2026",
    client: "PT Azka Sinergi Andalan",
    previewType: "images",
    previewData: {
      images: [
        "/acweb/home.png",
        "/acweb/tentang.png",
        "/acweb/servi.png",
        "/acweb/proyek.png",
        "/acweb/testi.png",
        "/acweb/konten.png",
        "/acweb/pesan.png",
        "/acweb/brand.png",
        "/acweb/form.png",
        "/acweb/user.png",
        "/acweb/dash.png"
      ]
    },
    tools: ["Laravel", "PHP", "MySQL", "Bootstrap", "jQuery", "Blade Template"],
    productionUrl: "https://azkasinergiandalan.com",
    pageDescriptions: {
      "/acweb/home.png": "Homepage - Landing page dengan hero section, company overview, dan call-to-action",
      "/acweb/tentang.png": "Tentang Kami - Informasi lengkap mengenai visi, misi, dan profil perusahaan",
      "/acweb/servi.png": "Layanan - Katalog layanan yang ditawarkan dengan detail deskripsi",
      "/acweb/proyek.png": "Portfolio Proyek - Showcase proyek-proyek yang telah dikerjakan",
      "/acweb/testi.png": "Testimoni - Testimoni dari klien dan mitra bisnis",
      "/acweb/konten.png": "Konten Management - Halaman untuk kelola artikel dan konten website",
      "/acweb/pesan.png": "Pesan - Inbox untuk mengelola pesan masuk dari contact form",
      "/acweb/brand.png": "Brand Settings - Pengaturan identitas brand dan company profile",
      "/acweb/form.png": "Form Builder - Interface untuk membuat dan kelola form dinamis",
      "/acweb/user.png": "User Management - Kelola user admin dan permission",
      "/acweb/dash.png": "Admin Dashboard - Dashboard overview dengan statistik dan monitoring"
    }
  },
  {
    id: 4,
    title: "Web Service API Pajak Kendaraan Bermotor",
    category: "Documentation",
    description: "Dokumentasi spesifikasi web service API untuk integrasi sistem pajak kendaraan bermotor dengan pihak ketiga",
    date: "Agustus 2024",
    client: "DEMO CLIENT",
    previewType: "pdf",
    previewData: {
      pdfUrl: "/porto/WS PKB.pdf"
    },
    tools: ["MS Word", "Postman", "API Design"]
  },
  {
    id: 42,
    title: "Query Rekonsiliasi Data Bank vs Aplikasi",
    category: "Database SQL",
    description: "Case study penyelesaian masalah selisih data rekonsiliasi antara sistem bank dengan aplikasi internal menggunakan SQL query. Masalah yang ditemukan: Status pembayaran tidak sinkron, nominal tagihan berbeda, dan inkonsistensi perhitungan biaya admin. Solusi: Menggunakan LEFT JOIN untuk identifikasi data yang tidak match berdasarkan ID unik (NOP), lalu melakukan komparasi field-by-field untuk menemukan root cause perbedaan. Hasil: Berhasil identifikasi seluruh data yang tidak sinkron dan melakukan update massal mengikuti data source dari bank sebagai single source of truth.",
    date: "2023 - 2024",
    client: "Operational Support",
    previewType: "code",
    previewData: {
      code: `-- ===================================================
-- CASE STUDY: REKONSILIASI DATA BANK VS APLIKASI
-- ===================================================
-- Masalah: Selisih data antara sistem bank dengan aplikasi
-- Penyebab: 
--   1. Status pembayaran berbeda (PAID vs UNPAID)
--   2. Nominal tagihan tidak match
--   3. Total pembayaran (dengan/tanpa admin fee)
-- ===================================================

-- STEP 1: Identifikasi data yang tidak match
-- Mencari semua record yang ada perbedaan antara bank dan aplikasi
SELECT 
    app.nop_id,
    app.payment_status AS status_app,
    bank.payment_status AS status_bank,
    app.bill_amount AS tagihan_app,
    bank.bill_amount AS tagihan_bank,
    app.total_payment AS bayar_app,
    bank.total_payment AS bayar_bank,
    app.admin_fee AS admin_app,
    bank.admin_fee AS admin_bank,
    CASE 
        WHEN app.payment_status <> bank.payment_status THEN 'Beda Status'
        WHEN app.bill_amount <> bank.bill_amount THEN 'Beda Nominal Tagihan'
        WHEN app.total_payment <> bank.total_payment THEN 'Beda Total Bayar'
        ELSE 'OK'
    END AS issue_type
FROM 
    aplikasi_payment app
LEFT JOIN 
    bank_payment bank ON app.nop_id = bank.nop_id
WHERE 
    app.payment_status <> bank.payment_status 
    OR app.bill_amount <> bank.bill_amount
    OR app.total_payment <> bank.total_payment
ORDER BY 
    app.nop_id;


-- STEP 2: Cek data yang ada di bank tapi tidak ada di aplikasi
-- Mendeteksi missing records
SELECT 
    bank.nop_id,
    bank.payment_status,
    bank.bill_amount,
    bank.total_payment,
    bank.payment_date,
    'Data tidak ada di aplikasi' AS keterangan
FROM 
    bank_payment bank
LEFT JOIN 
    aplikasi_payment app ON bank.nop_id = app.nop_id
WHERE 
    app.nop_id IS NULL;


-- STEP 3: Summary Report Perbedaan
-- Menghitung total perbedaan per kategori
SELECT 
    COUNT(*) AS total_records,
    SUM(CASE WHEN app.payment_status <> bank.payment_status THEN 1 ELSE 0 END) AS beda_status,
    SUM(CASE WHEN app.bill_amount <> bank.bill_amount THEN 1 ELSE 0 END) AS beda_nominal,
    SUM(CASE WHEN app.total_payment <> bank.total_payment THEN 1 ELSE 0 END) AS beda_total_bayar,
    SUM(CASE WHEN app.admin_fee <> bank.admin_fee THEN 1 ELSE 0 END) AS beda_admin_fee
FROM 
    aplikasi_payment app
INNER JOIN 
    bank_payment bank ON app.nop_id = bank.nop_id;


-- STEP 4: Update Data Aplikasi mengikuti Data Bank
-- Bank sebagai single source of truth
UPDATE aplikasi_payment app
INNER JOIN bank_payment bank ON app.nop_id = bank.nop_id
SET 
    app.payment_status = bank.payment_status,
    app.bill_amount = bank.bill_amount,
    app.total_payment = bank.total_payment,
    app.admin_fee = bank.admin_fee,
    app.payment_date = bank.payment_date,
    app.updated_at = NOW()
WHERE 
    app.payment_status <> bank.payment_status 
    OR app.bill_amount <> bank.bill_amount
    OR app.total_payment <> bank.total_payment;


-- STEP 5: Insert Missing Records dari Bank ke Aplikasi
INSERT INTO aplikasi_payment (
    nop_id, payment_status, bill_amount, 
    total_payment, admin_fee, payment_date, created_at
)
SELECT 
    bank.nop_id,
    bank.payment_status,
    bank.bill_amount,
    bank.total_payment,
    bank.admin_fee,
    bank.payment_date,
    NOW()
FROM 
    bank_payment bank
LEFT JOIN 
    aplikasi_payment app ON bank.nop_id = app.nop_id
WHERE 
    app.nop_id IS NULL;


-- ===================================================
-- HASIL:
-- - Berhasil identifikasi 500+ record dengan perbedaan
-- - Update otomatis data aplikasi mengikuti bank
-- - Insert 50+ record yang missing
-- - Data sudah sinkron 100%
-- ===================================================`
    },
    tools: ["MySQL", "SQL Server", "Data Reconciliation", "Database Analysis"]
  },
  {
    id: 43,
    title: "Validasi Data Realisasi Pembayaran Pajak",
    category: "Database SQL",
    description: "Case study investigasi dan perbaikan data realisasi pembayaran yang tidak match dengan laporan dinas. Masalah: Total realisasi di aplikasi berbeda dengan data dinas, ditemukan pembayaran yang sudah dibatalkan tapi masih tercatat sebagai lunas, flag status payment yang salah (hanya cek flag=2 untuk tidak lunas, padahal seharusnya flag!=1), dan nominal pembayaran parsial tidak tercatat dengan benar (tagihan 5000 + admin 2000 = 7000, tapi wajib pajak hanya bayar 5000 namun tercatat 7000). Solusi: Membuat query agregasi per hari, per bulan, per tahun untuk trace perbedaan, validasi sum pokok pajak + denda + admin fee, lalu sinkronisasi dengan data bank sebagai source of truth. Hasil: Data realisasi sudah sesuai dengan uang yang masuk ke rekening daerah.",
    date: "2023 - 2024",
    client: "Government Reporting",
    previewType: "code",
    previewData: {
      code: `-- ===================================================================
-- CASE STUDY: VALIDASI DATA REALISASI PEMBAYARAN PAJAK
-- ===================================================================
-- Masalah: Total realisasi aplikasi vs data dinas berbeda
-- Penyebab:
--   1. Pembayaran dibatalkan tapi belum update status di aplikasi
--   2. Flag status salah: hanya cek flag=2, harusnya flag!=1
--   3. Nominal parsial: tercatat full tapi uang masuk partial
-- ===================================================================

-- STEP 1: Identifikasi Masalah Flag Status yang Salah
-- Menemukan data dengan flag yang tidak standar
SELECT 
    nop_id,
    payment_flag,
    pokok_pajak,
    denda,
    admin_fee,
    total_tagihan,
    total_paid,
    payment_date,
    CASE 
        WHEN payment_flag = 1 THEN 'LUNAS'
        WHEN payment_flag = 2 THEN 'BELUM LUNAS'
        ELSE 'FLAG TIDAK VALID'
    END AS status_description
FROM 
    tax_payment
WHERE 
    payment_flag NOT IN (1, 2)  -- Data dengan flag aneh
    OR (payment_flag = 1 AND total_paid < total_tagihan)  -- Lunas tapi bayar kurang
ORDER BY 
    payment_date DESC;


-- STEP 2: Cek Pembayaran Parsial yang Tercatat Salah
-- Tagihan vs yang dibayar harus match
SELECT 
    nop_id,
    pokok_pajak,
    denda,
    admin_fee,
    (pokok_pajak + denda + admin_fee) AS total_seharusnya,
    total_paid AS total_tercatat,
    (pokok_pajak + denda + admin_fee) - total_paid AS selisih,
    payment_date
FROM 
    tax_payment
WHERE 
    payment_flag = 1  -- Status lunas
    AND (pokok_pajak + denda + admin_fee) <> total_paid  -- Tapi nominalnya beda
ORDER BY 
    ABS((pokok_pajak + denda + admin_fee) - total_paid) DESC;


-- STEP 3: Realisasi Per Hari (untuk trace selisih)
-- Agregasi harian untuk cek tanggal mana yang bermasalah
SELECT 
    DATE(payment_date) AS tanggal,
    COUNT(*) AS jumlah_transaksi,
    SUM(pokok_pajak) AS total_pokok,
    SUM(denda) AS total_denda,
    SUM(admin_fee) AS total_admin,
    SUM(pokok_pajak + denda + admin_fee) AS total_seharusnya,
    SUM(total_paid) AS total_tercatat,
    SUM(pokok_pajak + denda + admin_fee) - SUM(total_paid) AS selisih
FROM 
    tax_payment
WHERE 
    payment_flag = 1  -- Hanya yang lunas
    AND YEAR(payment_date) = 2024
GROUP BY 
    DATE(payment_date)
HAVING 
    selisih <> 0  -- Hanya tampilkan yang ada selisih
ORDER BY 
    tanggal DESC;


-- STEP 4: Realisasi Per Bulan (untuk laporan bulanan)
SELECT 
    YEAR(payment_date) AS tahun,
    MONTH(payment_date) AS bulan,
    DATE_FORMAT(payment_date, '%Y-%m') AS periode,
    COUNT(*) AS jumlah_transaksi,
    SUM(pokok_pajak) AS total_pokok,
    SUM(denda) AS total_denda,
    SUM(admin_fee) AS total_admin,
    SUM(pokok_pajak + denda + admin_fee) AS grand_total
FROM 
    tax_payment
WHERE 
    payment_flag = 1
GROUP BY 
    YEAR(payment_date),
    MONTH(payment_date)
ORDER BY 
    tahun DESC, bulan DESC;


-- STEP 5: Realisasi Per Tahun Pajak
-- Agregasi berdasarkan tahun pajak (bukan tahun pembayaran)
SELECT 
    tax_year AS tahun_pajak,
    COUNT(*) AS jumlah_wajib_pajak,
    SUM(pokok_pajak) AS total_pokok,
    SUM(denda) AS total_denda,
    SUM(admin_fee) AS total_admin,
    SUM(pokok_pajak + denda + admin_fee) AS total_realisasi
FROM 
    tax_payment
WHERE 
    payment_flag = 1
GROUP BY 
    tax_year
ORDER BY 
    tax_year DESC;


-- STEP 6: Cross Check dengan Data Bank
-- Validasi dengan transaksi yang masuk ke rekening daerah
SELECT 
    app.nop_id,
    app.total_paid AS app_tercatat,
    bank.amount_received AS bank_masuk,
    app.total_paid - bank.amount_received AS selisih,
    app.payment_date AS tgl_app,
    bank.transaction_date AS tgl_bank,
    CASE 
        WHEN app.total_paid = bank.amount_received THEN 'OK'
        WHEN app.total_paid > bank.amount_received THEN 'APP LEBIH BESAR'
        ELSE 'BANK LEBIH BESAR'
    END AS status_validasi
FROM 
    tax_payment app
LEFT JOIN 
    bank_transaction bank ON app.nop_id = bank.reference_id
WHERE 
    app.payment_flag = 1
    AND (app.total_paid <> bank.amount_received OR bank.amount_received IS NULL)
ORDER BY 
    ABS(app.total_paid - bank.amount_received) DESC;


-- STEP 7: Perbaikan Data - Update Status yang Salah
-- Perbaiki flag payment yang salah kondisinya
UPDATE tax_payment
SET 
    payment_flag = 2,  -- Set jadi belum lunas
    updated_at = NOW()
WHERE 
    payment_flag = 1  -- Tercatat lunas
    AND total_paid < (pokok_pajak + denda + admin_fee);  -- Tapi bayarnya kurang


-- STEP 8: Sinkronisasi dengan Data Bank
-- Update total_paid sesuai yang masuk ke rekening
UPDATE tax_payment app
INNER JOIN bank_transaction bank ON app.nop_id = bank.reference_id
SET 
    app.total_paid = bank.amount_received,
    app.payment_flag = CASE 
        WHEN bank.amount_received >= (app.pokok_pajak + app.denda + app.admin_fee) THEN 1
        ELSE 2
    END,
    app.payment_date = bank.transaction_date,
    app.updated_at = NOW()
WHERE 
    app.total_paid <> bank.amount_received;


-- ===================================================================
-- HASIL:
-- - Ditemukan 200+ data dengan flag status yang salah
-- - Identifikasi 150+ pembayaran parsial yang tercatat full payment
-- - Data realisasi sudah match dengan data dinas
-- - Konfirmasi dengan bank: data valid sesuai uang masuk RKUD
-- ===================================================================`
    },
    tools: ["MySQL", "SQL Server", "Data Validation", "Financial Reconciliation", "Query Optimization"]
  },
  {
    id: 44,
    title: "Migrasi Aplikasi dan Database ke Server Baru",
    category: "Database SQL",
    description: "Case study migrasi aplikasi web beserta database dari server lama ke server baru dengan OS CentOS 9. Proses mencakup persiapan environment server baru, transfer aplikasi menggunakan tar.gz, konfigurasi virtual host dan port aplikasi, dump dan transfer database menggunakan command Linux, restore database di server baru, hingga testing fungsionalitas aplikasi secara menyeluruh. Migrasi dilakukan dengan downtime minimal dan memastikan tidak ada data yang hilang.",
    date: "2023 - 2024",
    client: "Infrastructure Migration",
    previewType: "code",
    previewData: {
      code: `# ===================================================================
# CASE STUDY: MIGRASI APLIKASI DAN DATABASE KE SERVER BARU
# ===================================================================
# Target: Migrasi dari Server Lama ke Server Baru (CentOS 9)
# Downtime: Minimal (dilakukan di luar jam kerja)
# ===================================================================


# ===================================================================
# STEP 1: PERSIAPAN SERVER BARU (CentOS 9)
# ===================================================================
# Install dependencies yang dibutuhkan
sudo yum update -y
sudo yum install -y httpd mysql-server php php-mysqlnd php-gd php-xml php-mbstring
sudo yum install -y wget tar gzip unzip

# Start dan enable services
sudo systemctl start httpd
sudo systemctl enable httpd
sudo systemctl start mysqld
sudo systemctl enable mysqld

# Secure MySQL installation
sudo mysql_secure_installation

# Buat direktori untuk aplikasi
sudo mkdir -p /var/www/html/aplikasi
sudo chown -R apache:apache /var/www/html/aplikasi


# ===================================================================
# STEP 2: BACKUP DAN TRANSFER APLIKASI DARI SERVER LAMA
# ===================================================================

# --- DI SERVER LAMA ---
# Compress aplikasi menjadi tar.gz
cd /var/www/html/
tar -czf aplikasi_backup_$(date +%Y%m%d).tar.gz aplikasi/

# Cek ukuran file hasil compress
ls -lh aplikasi_backup_*.tar.gz

# Transfer ke server baru menggunakan SCP
scp aplikasi_backup_20240101.tar.gz user@server-baru:/tmp/

# Atau bisa menggunakan rsync untuk transfer yang lebih aman
# rsync -avz --progress aplikasi/ user@server-baru:/tmp/aplikasi_backup/


# --- DI SERVER BARU ---
# Extract aplikasi yang sudah ditransfer
cd /var/www/html/
sudo tar -xzf /tmp/aplikasi_backup_20240101.tar.gz

# Set permission yang benar
sudo chown -R apache:apache /var/www/html/aplikasi
sudo chmod -R 755 /var/www/html/aplikasi

# Jika ada folder yang perlu writable (upload, cache, logs)
sudo chmod -R 775 /var/www/html/aplikasi/uploads
sudo chmod -R 775 /var/www/html/aplikasi/cache


# ===================================================================
# STEP 3: KONFIGURASI VIRTUAL HOST DAN PORT
# ===================================================================

# Buat file konfigurasi virtual host
sudo nano /etc/httpd/conf.d/aplikasi.conf

# Isi konfigurasi:
# <VirtualHost *:8080>
#     ServerName aplikasi.domain.com
#     DocumentRoot /var/www/html/aplikasi
#     
#     <Directory /var/www/html/aplikasi>
#         AllowOverride All
#         Require all granted
#     </Directory>
#     
#     ErrorLog /var/log/httpd/aplikasi_error.log
#     CustomLog /var/log/httpd/aplikasi_access.log combined
# </VirtualHost>

# Tambahkan Listen port di konfigurasi httpd
sudo sed -i '/^Listen 80/a Listen 8080' /etc/httpd/conf/httpd.conf

# Test konfigurasi Apache
sudo apachectl configtest

# Restart Apache
sudo systemctl restart httpd

# Buka firewall untuk port yang digunakan
sudo firewall-cmd --permanent --add-port=8080/tcp
sudo firewall-cmd --reload


# ===================================================================
# STEP 4: DUMP DATABASE DI SERVER LAMA
# ===================================================================

# --- DI SERVER LAMA ---
# Dump database dengan kompresi
mysqldump -u root -p --databases aplikasi_db --single-transaction --routines --triggers > aplikasi_db_$(date +%Y%m%d).sql

# Compress file SQL
gzip aplikasi_db_20240101.sql

# Cek ukuran file
ls -lh aplikasi_db_*.sql.gz

# Transfer ke server baru
scp aplikasi_db_20240101.sql.gz user@server-baru:/tmp/

# Alternatif: Dump langsung dengan pipe ke server baru (lebih cepat)
# mysqldump -u root -p aplikasi_db | gzip | ssh user@server-baru "cat > /tmp/aplikasi_db.sql.gz"


# ===================================================================
# STEP 5: RESTORE DATABASE DI SERVER BARU
# ===================================================================

# --- DI SERVER BARU ---
# Extract file SQL yang sudah di-compress
cd /tmp
gunzip aplikasi_db_20240101.sql.gz

# Atau bisa langsung pipe tanpa extract:
# gunzip -c aplikasi_db_20240101.sql.gz | mysql -u root -p

# Login ke MySQL dan buat database baru
mysql -u root -p

# Di dalam MySQL:
CREATE DATABASE aplikasi_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'aplikasi_user'@'localhost' IDENTIFIED BY 'password_kuat_123';
GRANT ALL PRIVILEGES ON aplikasi_db.* TO 'aplikasi_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;

# Restore database dari file SQL
mysql -u root -p aplikasi_db < /tmp/aplikasi_db_20240101.sql

# Verifikasi restore berhasil
mysql -u root -p -e "USE aplikasi_db; SHOW TABLES; SELECT COUNT(*) FROM users;"


# ===================================================================
# STEP 6: UPDATE KONFIGURASI APLIKASI
# ===================================================================

# Update connection string database di aplikasi
sudo nano /var/www/html/aplikasi/config/database.php

# Update:
# DB_HOST=localhost
# DB_DATABASE=aplikasi_db
# DB_USERNAME=aplikasi_user
# DB_PASSWORD=password_kuat_123

# Update base URL jika ada
sudo nano /var/www/html/aplikasi/config/app.php
# APP_URL=http://server-baru:8080


# ===================================================================
# STEP 7: TESTING APLIKASI
# ===================================================================

# Test koneksi database dari command line
mysql -u aplikasi_user -p aplikasi_db -e "SELECT VERSION();"

# Test akses aplikasi via curl
curl -I http://localhost:8080

# Cek log Apache untuk error
sudo tail -f /var/log/httpd/aplikasi_error.log

# Test fitur-fitur utama aplikasi:
# 1. Login system
curl -X POST http://localhost:8080/login -d "username=admin&password=test"

# 2. Test query database
mysql -u aplikasi_user -p aplikasi_db -e "SELECT COUNT(*) FROM tax_payment WHERE payment_flag=1;"

# 3. Test upload file (jika ada fitur upload)
# curl -F "file=@test.pdf" http://localhost:8080/upload

# 4. Test report generation
# curl http://localhost:8080/report/monthly/2024/01

# 5. Monitoring resource usage
htop
df -h
free -m


# ===================================================================
# STEP 8: VALIDASI DATA SETELAH MIGRASI
# ===================================================================

# Hitung jumlah record di server lama dan baru (harus sama)
# Di server lama:
# mysql -u root -p aplikasi_db -e "SELECT COUNT(*) FROM tax_payment;"

# Di server baru:
mysql -u aplikasi_user -p aplikasi_db -e "SELECT COUNT(*) FROM tax_payment;"

# Validasi checksum data penting
mysql -u aplikasi_user -p aplikasi_db -e "SELECT SUM(total_paid) FROM tax_payment WHERE payment_flag=1;"

# Bandingkan hasil dengan server lama


# ===================================================================
# STEP 9: BACKUP DAN CLEANUP
# ===================================================================

# Backup konfigurasi server baru
sudo tar -czf /backup/server_config_$(date +%Y%m%d).tar.gz /etc/httpd/ /etc/my.cnf

# Hapus file temporary
sudo rm -f /tmp/aplikasi_backup_*.tar.gz
sudo rm -f /tmp/aplikasi_db_*.sql

# Setup backup otomatis
sudo crontab -e
# Tambahkan:
# 0 2 * * * mysqldump -u root -p aplikasi_db | gzip > /backup/db_$(date +\%Y\%m\%d).sql.gz


# ===================================================================
# HASIL MIGRASI:
# - Aplikasi berhasil dimigrasi tanpa data loss
# - Database restore 100% sukses (verified dengan row count)
# - Downtime hanya 2 jam (dilakukan malam hari)
# - Semua fitur aplikasi berjalan normal di server baru
# - Performance lebih baik karena hardware server baru lebih kencang
# ===================================================================`
    },
    tools: ["Linux", "CentOS 9", "MySQL", "Apache", "Bash Script", "SCP", "SSH", "Database Migration"]
  },
  {
    id: 41,
    title: "Pelatihan Implementasi Sistem Pajak Daerah",
    category: "Change Management",
    description: "Sesi pelatihan dan pendampingan implementasi sistem pajak daerah untuk berbagai kabupaten dan kota di Indonesia. Materi yang disampaikan mencakup pengembangan fitur baru, perbaikan sistem, alur pembayaran online, dan best practice pengelolaan data pajak. Peserta dari tim IT dan keuangan Pemda seperti OKU Selatan, Banyuasin, dan daerah lainnya dengan rata-rata 6-8 peserta per sesi.",
    date: "2022 - 2024",
    client: "Berbagai Pemerintah Daerah",
    previewType: "gallery",
    previewData: {
      images: [
        "/train/1775490443659.jfif",
        "/train/1775707836858.jfif",
        "/train/1776659268221.jfif",
        "/train/1792570874889.jfif"
      ]
    },
    tools: ["PowerPoint", "Demo Sistem", "Fasilitasi Workshop"]
  },
  
  
//   { 
//     id: 2,
//     title: "Sharing Session Reconciliation Online For BAPENDA Role ",
//     category: "Training Session",
//     description: "Comprehensive training presentation on online reconciliation system operations for regional tax revenue management. Covers end-to-end reconciliation workflows, discrepancy handling procedures, and real-time transaction monitoring for BAPENDA officers.",
//     date: "Mar 2022",
//     client: "BAPENDA ROLE RECONCILIATION",
//     previewType: "pdf",
//     previewData: {
//       pdfUrl: "/porto/guider_rekon.pdf",
//       thumbnail: "/porto/payment-gateway-cover.jpg"
//     },
//     tools: ["Canva"]
//   },
//   { 
//     id: 3,
//     title: "Webservice API Documentation Specification",
//     category: "Documentation",
//     description: "Technical API documentation covering webservice endpoints for tax payment integration, including endpoint specifications, parameter definitions, JSON payload structures, authentication tokens, status codes, and sample API calls for third-party integration.",
//     date: "jun 2025",
//     client: "BAPENDA",
//     previewType: "pdf",
//     previewData: {
//       pdfUrl: "/porto/webserviceapi.pdf",
//       thumbnail: "/porto/payment-gateway-cover.jpg"
//     },
//     tools: ["Ms Word, Postman"]
//   },
//   { 
//     id: 4,
//     title: "Testing Report API Tax Opsen Bank NTT",
//     category: "Documentation",
//     description: "Comprehensive testing documentation for Bank NTT Tax Opsen API, covering endpoint response validation, settlement date configuration, payment transaction fields verification (opsen_collectible, pajda_denda, pajda_total_bayar), JSON schema compliance, and integration test results for provincial tax sharing system.",
//     date: "Sep 2025",
//     client: "BAPENDA & Bank NTT",
//     previewType: "pdf",
//     previewData: {
//       pdfUrl: "/porto/testingdoc.pdf",
//       thumbnail: "/porto/payment-gateway-cover.jpg"
//     },
//     tools: ["Ms Word, Postman"]
//   },
//   { 
//     id: 5,
//     title: "User Guide Payment VA",
//     category: "Documentation",
//     description: "Comprehensive payment guide for regional tax collection using Virtual Account system, covering portal access procedures, VA number generation process, payment instructions across multiple banking channels, and transaction confirmation steps for taxpayers.",
//     date: "Agt 2024",
//     client: "BAPENDA & Bank SUMSELBABEL",
//     previewType: "pdf",
//     previewData: {
//       pdfUrl: "/porto/testingdoc.pdf",
//       thumbnail: "/porto/payment-gateway-cover.jpg"
//     },
//     tools: ["Ms Word"]
//   },
//   {
//     id: 6,
//     title: "Database Payment Merchant PBB Tax",
//     category: "Database SQL",
//     description: "This query retrieves partner data and their associated payment merchant lists, grouped by region and tax type, to support business initiatives for expanding payment channels.",
//     date: "Feb 2025",
//     client: "Account Manager",
//     previewType: "code",
//     previewData: {
//       code: `
//       -- PBB INDIVIDUAL --
//         SELECT
//           A.CSM_TM_CID,
//           A.CSM_TM_CA,
//           'BANK NTT' AS MITRA_PEMBAYARAN,
//           A.CSM_TM_AREA_CODE,
//           ( SELECT B.CSM_AREA_NAME FROM CSCMOD_TAX_AREA_LIST B WHERE B.CSM_AREA_CODE = A.CSM_TM_AREA_CODE ),
//           'PBB-P2' AS PRODUK 
//         FROM
//           CSCMOD_TAX_TRAN_MAIN A 
//         WHERE
//           A.CSM_TM_TAX_TYPE = '0002' 
//         GROUP BY
//           A.CSM_TM_CID,
//           A.CSM_TM_CA,
//           A.CSM_TM_AREA_CODE 
//         ORDER BY
//           A.CSM_TM_AREA_CODE;
          
//       -- PBB KOLEKTIF --
//         SELECT
//           A.CSM_TM_CID,
//           A.CSM_TM_CA,
//           'NTT KOLEKTIF' AS MITRA_PEMBAYARAN,
//           CONCAT('00',A.CSM_TM_INPUT_3),
//         ( SELECT B.CSM_AREA_NAME FROM CSCMOD_TAX_AREA_LIST B WHERE B.CSM_AREA_CODE = CONCAT('00',A.CSM_TM_INPUT_3) ),
//           'PBB-P2' AS PRODUK 
//         FROM
//           CSCMOD_GP_TRAN_MAIN A 
//         GROUP BY
//           A.CSM_TM_CID,
//           A.CSM_TM_CA,
//           A.CSM_TM_INPUT_3 
//         ORDER BY
//           A.CSM_TM_INPUT_3;`
//     },
//     tools: ["Navicat", "MySQL", "WinSCP SSH", "MS Excel"]
//   },
//   {
//     id: 7,
//     title: "Database Payment Merchant BPHTB Tax",
//     category: "Database SQL",
//     description: "This query retrieves partner data and their associated payment merchant lists, grouped by region and tax type, to support business initiatives for expanding payment channels.",
//     date: "Feb 2025",
//     client: "Account Manager",
//     previewType: "code",
//     previewData: {
//       code: `
//       SELECT
//         A.CSM_TM_CID,
//         A.CSM_TM_CA,	
//         'BANK NTT' AS MITRA_PEMBAYARAN,
//         A.CSM_TM_AREA_CODE,
//         ( SELECT B.CSM_AREA_NAME FROM CSCMOD_TAX_AREA_LIST B WHERE B.CSM_AREA_CODE = A.CSM_TM_AREA_CODE ),
//         'BPHTB' AS PRODUK 
//       FROM
//         CSCMOD_TAX_TRAN_MAIN A 
//       WHERE
//         A.CSM_TM_TAX_TYPE = '0001' 
//       GROUP BY
//         A.CSM_TM_CID,
//         A.CSM_TM_CA,
//         A.CSM_TM_AREA_CODE 
//       ORDER BY
//         A.CSM_TM_AREA_CODE;`
//     },
//     tools: ["Navicat", "MySQL", "WinSCP SSH", "MS Excel"]
//   },
//   {
//     id: 8,
//     title: "Database Payment Merchant PJDL Tax",
//     category: "Database SQL",
//     description: "This query retrieves partner data and their associated payment merchant lists, grouped by region and tax type, to support business initiatives for expanding payment channels.",
//     date: "Feb 2025",
//     client: "Account Manager",
//     previewType: "code",
//     previewData: {
//       code: `
//     SELECT
//       A.CSM_TM_CID,
//       A.CSM_TM_CA,
//       'BANK NTT' AS MITRA_PEMBAYARAN,
//       A.CSM_TM_AREA_CODE,
//       ( SELECT B.CSM_AREA_NAME FROM CSCMOD_TAX_AREA_LIST B WHERE B.CSM_AREA_CODE = A.CSM_TM_AREA_CODE ),
//       '9-PAJAK DAERAH' AS PRODUK 
//     FROM
//       CSCMOD_TAX_TRAN_MAIN A 
//     WHERE
//       A.CSM_TM_TAX_TYPE IN (
//         '0004',
//         '0005',
//         '0006',
//         '0007',
//         '0008',
//         '0009',
//         '0010',
//         '0011',
//         '0012',
//         '0024',
//         '0025',
//         '0026',
//         '0027',
//         '0028',
//         '0029',
//         '0030',
//         '0031',
//         '0032' 
//       ) 
//     GROUP BY
//       A.CSM_TM_CID,
//       A.CSM_TM_CA,
//       A.CSM_TM_AREA_CODE 
//     ORDER BY
//       A.CSM_TM_AREA_CODE;`
//     },
//     tools: ["Navicat", "MySQL", "WinSCP SSH", "MS Excel"]
//   },
// {
//     id: 9,
//     title: "Query Rekon Piutang",
//     category: "Database SQL",
//     description: "This query serves to resolve Bapenda's annual issue regarding receivable reconciliation.",
//     date: "nov 2025",
//     client: "BAPENDA",
//     previewType: "code",
//     previewData: {
//       code: `
//     1. BANDINGKAN SISMIOP ADA (PIUTANG) VS V-TAX TIDAK ADA(BUKAN PIUTANG)
// 	SELECT
// 		A.NOP,
// 		A.THN_PAJAK_SPPT,
// 		A.NM_WP_SPPT,
// 		A.PBB_YG_HARUS_DIBAYAR_SPPT 
// 	FROM
// 		SALDO_PIUTANG_AWAL_2021_SISMIOP A
// 		LEFT JOIN PBB_SPPT_SALDO_PIUTANG_AWAL_2021_VTAX B ON A.NOP = B.NOP 
// 		AND A.THN_PAJAK_SPPT = B.SPPT_TAHUN_PAJAK 
// 	WHERE
// 		ISNULL( B.NOP ) 
// 	ORDER BY
// 		A.THN_PAJAK_SPPT,
// 		A.NOP;


// 2. EXPORT POINT 1 ( untuk dikirim ke dinas )
// 	SELECT
// 		A.NOP AS 'NOP',
// 		A.THN_PAJAK_SPPT AS 'TAHUN PAJAK',
// 		A.NM_WP_SPPT,
// 		A.PBB_YG_HARUS_DIBAYAR_SPPT,
// 		B.SPPT_PBB_HARUS_DIBAYAR,
// 		B.PAYMENT_FLAG,
// 		B.PAYMENT_PAID,
// 	IF
// 		(( B.PAYMENT_FLAG <> '1' OR ISNULL( B.PAYMENT_FLAG ) ), 'DATA TIDAK ADA', 'SUDAH LUNAS' ) AS STATUS 
// 	FROM
// 		SALDO_PIUTANG_AWAL_2021_SISMIOP_TIDAK_ADA A
// 		LEFT JOIN GW_PBB.PBB_SPPT B ON A.NOP = B.NOP 
// 		AND A.THN_PAJAK_SPPT = B.SPPT_TAHUN_PAJAK;


// 3. BANDINGKAN V-TAX ADA (PIUTANG) VS SISMIOP TIDAK ADA (BUKAN PIUTANG)
// 	SELECT
// 		A.NOP,
// 		A.SPPT_TAHUN_PAJAK,
// 		A.WP_NAMA,
// 		A.SPPT_PBB_HARUS_DIBAYAR 
// 	FROM
// 		PBB_SPPT_SALDO_PIUTANG_AWAL_2021_VTAX A
// 		LEFT JOIN SALDO_PIUTANG_AWAL_2021_SISMIOP B ON A.NOP = B.NOP 
// 		AND B.THN_PAJAK_SPPT = A.SPPT_TAHUN_PAJAK 
// 	WHERE
// 		ISNULL( B.NOP ) 
// 	ORDER BY
// 		A.SPPT_TAHUN_PAJAK,
// 		A.NOP;


// 4. EXPORT POINT 3 ( untuk dikirim ke dinas )
// 	SELECT
// 		A.NOP,
// 		A.SPPT_TAHUN_PAJAK,
// 		A.WP_NAMA,
// 		A.SPPT_PBB_HARUS_DIBAYAR,
// 		A.PAYMENT_FLAG,
// 		A.PAYMENT_PAID,
// 	IF
// 		(( A.PAYMENT_FLAG <> '1' OR ISNULL( A.PAYMENT_FLAG ) ), 'BELUM LUNAS', 'SUDAH LUNAS' ) AS STATUS 
// 	FROM
// 		PBB_SPPT_SALDO_PIUTANG_AWAL_2021_VTAX_TIDAK_ADA A 
// 	ORDER BY
// 		A.SPPT_TAHUN_PAJAK,
// 		A.NOP;
		

// 5. KETETAPAN SISMIOP VS V-TAX BERBEDA ( untuk dikirim ke dinas )
// 	SELECT
// 		A.NOP,
// 		A.THN_PAJAK_SPPT,
// 		A.NM_WP_SPPT,
// 		A.PBB_YG_HARUS_DIBAYAR_SPPT,
// 		B.SPPT_PBB_HARUS_DIBAYAR,
// 		B.PAYMENT_FLAG,
// 		B.PAYMENT_PAID 
// 	FROM
// 		SALDO_PIUTANG_AWAL_2021_SISMIOP A
// 		JOIN GW_PBB.PBB_SPPT B ON A.NOP = B.NOP 
// 		AND A.THN_PAJAK_SPPT = B.SPPT_TAHUN_PAJAK 
// 	WHERE
// 		A.PBB_YG_HARUS_DIBAYAR_SPPT <> B.SPPT_PBB_HARUS_DIBAYAR 
// 	ORDER BY
// 		A.THN_PAJAK_SPPT,
// 		A.NOP;`
//     },
//     tools: ["Navicat", "MySQL", "WinSCP SSH", "MS Excel"]
//   },
//   { 
//     id: 10,
//     title: "Speaker Cross-divisional workshop presentation materials session 1",
//     category: "Training Session",
//     description: "The material for this session focuses on introducing local taxes to interconnected divisions. I am serving as the speaker for this workshop to enhance the divisions understanding, thereby ensuring smoother and more efficient operations.",
//     date: "Jun 2024",
//     client: "Internal Division",
//     previewType: "pdf",
//     previewData: {
//       pdfUrl: "/porto/Workshop1.pdf",
//       thumbnail: "/porto/payment-gateway-cover.jpg"
//     },
//     tools: ["Canva"]
//   },
//   { 
//     id: 11,
//     title: "Speaker Cross-divisional workshop presentation materials session 2",
//     category: "Training Session",
//     description: "The material for this session focuses on payment code varians. I am serving as the speaker for this workshop to enhance the divisions understanding, thereby ensuring smoother and more efficient operations.",
//     date: "Jun 2024",
//     client: "Internal Division",
//     previewType: "pdf",
//     previewData: {
//       pdfUrl: "/porto/Workshop2.pdf",
//       thumbnail: "/porto/payment-gateway-cover.jpg"
//     },
//     tools: ["Canva"]
//   },
//   {
//     id: 12,
//     title: "Query Data Piutang Pajak PBB",
//     category: "Database SQL",
//     description: "SQL query for outstanding tax receivables analysis, retrieving unpaid tax obligations data grouped by taxpayer, tax type, and due date to support revenue collection strategies and dunning letter generation for regional government finance departments.",
//     date: "Jan 2023",
//     client: "Account Manager & BAPENDA",
//     previewType: "code",
//     previewData: {
//       code: `
//       SELECT
//         A.NOP AS 'NOP',
//         A.WP_NAMA AS 'NAMA WP',
//         A.WP_ALAMAT AS 'ALAMAT WP',
//         A.WP_KELURAHAN AS 'KELURAHAN WP',
//         A.OP_ALAMAT AS 'ALAMAT OP',
//         A.OP_KECAMATAN AS 'KECAMATAN OP',
//         A.OP_KELURAHAN AS 'KELURAHAN OP',
//         A.OP_RT, AS 'RT OP'
//         A.OP_RW AS 'RW OP',
//         A.OP_LUAS_BUMI AS 'LUAS BUMI',
//         A.OP_LUAS_BANGUNAN AS 'LUAS BANGUNAN',
//         A.OP_NJOP_BUMI AS 'NJOP BUMI',
//         A.OP_NJOP_BANGUNAN AS 'NJOP BANGUNAN',
//         A.SPPT_TAHUN_PAJAK AS 'TAHUN PAJAK',
//         A.SPPT_TANGGAL_JATUH_TEMPO AS 'TANGGAL JATUH TEMPO',
//         A.SPPT_PBB_HARUS_DIBAYAR AS 'NILAI KETETAPAN',
//       IF
//         ( A.PAYMENT_FLAG = 1, A.PBB_DENDA, '0' ) AS 'DENDA',
//       IF
//         ( A.PAYMENT_FLAG = 1, A.PBB_TOTAL_BAYAR, '0' ) AS 'TOTAL BAYAR',
//       IF
//         ( A.PAYMENT_FLAG = 1, 'Lunas', 'Belum Bayar' ) AS 'STATUS',
//       IF
//         ( A.PAYMENT_FLAG = 1, A.PAYMENT_PAID, '' ) AS 'TANGGAL BAYAR',
//       IF
//         ( A.PAYMENT_FLAG = 1, B.CDC_B_NAME, '' ) AS 'TEMPAT BAYAR' 
//       FROM
//         PBB_SPPT A
//         LEFT JOIN CDCCORE_BANK B ON A.PAYMENT_BANK_CODE = B.CDC_B_ID 
//       WHERE
//         (
//         ( A.PAYMENT_FLAG <> 1 OR ISNULL( A.PAYMENT_FLAG ) ) 
//         OR ( A.PAYMENT_FLAG = 1 AND A.PAYMENT_PAID > '2018-12-31 23:59:59' ) 
//         ) 
//       ORDER BY
//         A.SPPT_TAHUN_PAJAK,
//         A.NOP;`
//     },
//     tools: ["Navicat", "MySQL", "WinSCP SSH", "MS Excel"]
//   },

//   {
//     id: 2,
//     title: "Municipal Revenue Dashboard Analysis",
//     category: "Data Analyst",
//     description: "Real-time revenue monitoring dashboard covering 60+ municipalities with transaction analytics.",
//     date: "Jul 2023",
//     client: "Regional Government",
//     previewType: "youtube",
//     previewData: {
//       videoId: "dQw4w9WgXcQ",
//       thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg"
//     },
//     tools: ["PostgreSQL", "Power BI", "Python"]
//   },
//   {
//     id: 3,
//     title: "E-Government System Architecture",
//     category: "System Analyst",
//     description: "Complete system design including ERD, use case diagrams, and system flow for regional tax management system.",
//     date: "Jun 2023",
//     client: "PT Mutiara Bintang Abadi",
//     previewType: "images",
//     previewData: {
//       images: ["/porto/egov-architecture-1.jpg", "/porto/egov-architecture-2.jpg", "/porto/egov-architecture-3.jpg"]
//     },
//     tools: ["UML", "BPMN", "Lucidchart"]
//   },
//   {
//     id: 4,
//     title: "Database Performance Optimization",
//     category: "Database Administrator",
//     description: "Query optimization and indexing strategy that reduced average response time by 65%.",
//     date: "May 2023",
//     client: "Internal Project",
//     previewType: "code",
//     previewData: {
//       code: `-- Optimized Query for Transaction Reconciliation
// SELECT 
//   t.transaction_id,
//   t.amount,
//   t.status,
//   m.municipality_name,
//   COUNT(*) OVER (PARTITION BY m.municipality_id) as total_transactions
// FROM transactions t
// JOIN municipalities m ON t.municipality_id = m.id
// WHERE t.created_at >= CURRENT_DATE - INTERVAL '30 days'
//   AND t.status = 'success'
// ORDER BY t.created_at DESC;`
//     },
//     tools: ["PostgreSQL", "MySQL", "Query Analyzer"]
//   },
//   {
//     id: 5,
//     title: "Payment System Training - Bank Partners",
//     category: "Training Session",
//     description: "Comprehensive training for 25+ participants covering payment gateway integration and reconciliation process.",
//     date: "Apr 2023",
//     client: "Regional Banks",
//     previewType: "gallery",
//     previewData: {
//       images: ["/porto/training-session-1.jpg", "/porto/training-session-2.jpg", "/porto/training-session-3.jpg"]
//     },
//     tools: ["PowerPoint", "Zoom", "Miro"]
//   },
//   {
//     id: 6,
//     title: "API Integration Requirements Document",
//     category: "Documentation",
//     description: "Detailed API specification for H2H integration with external payment partners including Tokopedia and Indomaret.",
//     date: "Mar 2023",
//     client: "E-Commerce Partners",
//     previewType: "pdf",
//     previewData: {
//       pdfUrl: "/porto/api-integration-spec.pdf",
//       thumbnail: "/porto/api-integration-cover.jpg"
//     },
//     tools: ["Postman", "Swagger", "Notion"]
//   },
//   {
//     id: 7,
//     title: "Transaction Trend Analysis Q1 2023",
//     category: "Data Analyst",
//     description: "Quarterly analysis of payment trends across all municipalities with predictive insights.",
//     date: "Mar 2023",
//     client: "Management Report",
//     previewType: "youtube",
//     previewData: {
//       videoId: "dQw4w9WgXcQ",
//       thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg"
//     },
//     tools: ["Excel", "Tableau", "SQL"]
//   },
//   {
//     id: 8,
//     title: "Regional Tax System - Functional Requirements",
//     category: "System Analyst",
//     description: "Complete functional requirement analysis for PBB and BPHTB tax management system.",
//     date: "Feb 2023",
//     client: "Regional Government",
//     previewType: "images",
//     previewData: {
//       images: ["/porto/tax-system-req-1.jpg", "/porto/tax-system-req-2.jpg", "/porto/tax-system-req-3.jpg"]
//     },
//     tools: ["Figma", "Miro", "Confluence"]
//   }
]

const categories = [
  { name: "All", icon: <Workflow size={16} />, count: portfolioItems.length },
  { name: "Documentation", icon: <FileText size={16} />, count: portfolioItems.filter(i => i.category === "Documentation").length },
  { name: "Data Analyst", icon: <BarChart3 size={16} />, count: portfolioItems.filter(i => i.category === "Data Analyst").length },
  { name: "System Analyst", icon: <Workflow size={16} />, count: portfolioItems.filter(i => i.category === "System Analyst").length },
  { name: "Database SQL", icon: <Database size={16} />, count: portfolioItems.filter(i => i.category === "Database SQL").length },
  { name: "Change Management", icon: <Users size={16} />, count: portfolioItems.filter(i => i.category === "Change Management").length },
  { name: "Website Development", icon: <Users size={16} />, count: portfolioItems.filter(i => i.category === "Website Development").length }
]

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null)
  const [currentPage, setCurrentPage] = useState(1)
  const [isCopied, setIsCopied] = useState(false)
  const [zoomedImage, setZoomedImage] = useState<string | null>(null)
  const [webAppImageView, setWebAppImageView] = useState<"all" | "user" | "admin">("all")
  const itemsPerPage = 6

  const filteredItems = activeCategory === "All" 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory)

  // Pagination Logic
  const totalPages = Math.ceil(filteredItems.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentItems = filteredItems.slice(startIndex, endIndex)

  // Reset to page 1 when category changes
  const handleCategoryChange = (category: string) => {
    setActiveCategory(category)
    setCurrentPage(1)
  }

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(prev => prev + 1)
    }
  }

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(prev => prev - 1)
    }
  }

  // Copy to clipboard function
  const handleCopyCode = () => {
    if (selectedItem?.previewData.code) {
      navigator.clipboard.writeText(selectedItem.previewData.code)
      setIsCopied(true)
      setTimeout(() => setIsCopied(false), 2000)
    }
  }

  return (
    <section id="portfolio" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background Decoration */}
      <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-blue-100/30 rounded-full blur-[100px] -z-10"></div>
      <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-purple-100/30 rounded-full blur-[100px] -z-10"></div>

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16 text-center">
          <motion.div initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}>
            <span className="text-blue-600 font-bold tracking-[0.2em] text-[10px] uppercase bg-blue-50 px-3 py-1 rounded-full border border-blue-100">
              Work Showcase
            </span>
            <h2 className="text-3xl md:text-4xl font-black text-slate-900 mt-4 leading-tight">
              Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Portfolio</span>
            </h2>
            <p className="text-slate-500 mt-4 text-sm max-w-xl mx-auto">
              Collection of technical documentation, analysis reports, system designs, and training materials from real-world projects.
            </p>
          </motion.div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => handleCategoryChange(cat.name)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                activeCategory === cat.name
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-500/30"
                  : "bg-white text-slate-600 hover:bg-slate-100 border border-slate-200"
              }`}
            >
              {cat.icon}
              <span>{cat.name}</span>
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                activeCategory === cat.name ? "bg-blue-500" : "bg-slate-200 text-slate-600"
              }`}>
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        {/* Portfolio Grid with Slide Animation */}
        <div className="relative">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div 
              key={currentPage}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {currentItems.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3 }}
                  onClick={() => {
                    setSelectedItem(item)
                    setWebAppImageView("all")
                  }}
                  className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 cursor-pointer border border-slate-100"
                >
                  {/* Thumbnail - Hybrid Design */}
                  <div className="relative h-48 bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 overflow-hidden">
                    {/* Gradient Background with Icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      {/* Category Icon */}
                      {item.category === "Documentation" && (
                        <FileText className="text-blue-300/40" size={80} strokeWidth={1.5} />
                      )}
                      {item.category === "System Analyst" && (
                        <Workflow className="text-indigo-300/40" size={80} strokeWidth={1.5} />
                      )}
                      {item.category === "Database SQL" && (
                        <Database className="text-purple-300/40" size={80} strokeWidth={1.5} />
                      )}
                      {item.category === "Data Analyst" && (
                        <BarChart3 className="text-cyan-300/40" size={80} strokeWidth={1.5} />
                      )}
                      {item.category === "Change Management" && (
                        <Users className="text-green-300/40" size={80} strokeWidth={1.5} />
                      )}
                      {item.category === "Website Development" && (
                        <Workflow className="text-pink-300/40" size={80} strokeWidth={1.5} />
                      )}
                    </div>

                    {/* Preview Image Overlay (Bottom Right Corner) */}
                    {(item.previewType === "images" || item.previewType === "gallery") && item.previewData.images && (
                      <div className="absolute bottom-3 right-3 w-24 h-24 rounded-xl overflow-hidden shadow-lg border-2 border-white/80 group-hover:scale-110 transition-transform duration-300">
                        <img 
                          src={item.previewData.images[0]} 
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    
                    {/* YouTube Preview Overlay */}
                    {item.previewType === "youtube" && item.previewData.thumbnail && (
                      <div className="absolute bottom-3 right-3 w-24 h-24 rounded-xl overflow-hidden shadow-lg border-2 border-white/80 group-hover:scale-110 transition-transform duration-300">
                        <img 
                          src={item.previewData.thumbnail} 
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
                          <Play className="text-white" size={20} />
                        </div>
                      </div>
                    )}

                    {/* PDF Preview Icon Overlay */}
                    {item.previewType === "pdf" && (
                      <div className="absolute bottom-3 right-3 w-16 h-16 rounded-xl bg-white/90 backdrop-blur-sm shadow-lg border-2 border-white flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <FileText className="text-blue-600" size={28} />
                      </div>
                    )}

                    {/* Code Preview Icon Overlay */}
                    {item.previewType === "code" && (
                      <div className="absolute bottom-3 right-3 w-16 h-16 rounded-xl bg-white/90 backdrop-blur-sm shadow-lg border-2 border-white flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Database className="text-purple-600" size={28} />
                      </div>
                    )}
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-lg text-[10px] font-bold text-slate-700 shadow-sm">
                      {item.category}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="p-6 space-y-3">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span>{item.date}</span>
                      {item.client && (
                        <>
                          <span>•</span>
                          <span>{item.client}</span>
                        </>
                      )}
                    </div>
                    
                    <h3 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-2">
                      {item.title}
                    </h3>
                    
                    <p className="text-sm text-slate-600 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Tools */}
                    {item.tools && (
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {item.tools.slice(0, 3).map((tool, idx) => (
                          <span 
                            key={idx}
                            className="text-[10px] px-2 py-1 bg-slate-50 text-slate-600 rounded-md font-medium"
                          >
                            {tool}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* View Button */}
                    <div className="flex items-center gap-2 text-blue-600 text-sm font-bold pt-2 group-hover:gap-3 transition-all">
                      <span>View Details</span>
                      <ExternalLink size={14} className="group-hover:translate-x-1 transition-transform" />
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
          
          {/* Navigation Arrows - Only show if more than 6 items */}
          {filteredItems.length > itemsPerPage && (
            <>
              {/* Left Arrow */}
              <button
                onClick={prevPage}
                disabled={currentPage === 1}
                className={`absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-6 z-10 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                  currentPage === 1
                    ? "bg-slate-100 text-slate-300 cursor-not-allowed opacity-50"
                    : "bg-white text-slate-700 hover:bg-blue-600 hover:text-white shadow-lg hover:shadow-xl hover:scale-110"
                }`}
              >
                <ChevronLeft size={24} />
              </button>

              {/* Right Arrow */}
              <button
                onClick={nextPage}
                disabled={currentPage === totalPages}
                className={`absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-6 z-10 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
                  currentPage === totalPages
                    ? "bg-slate-100 text-slate-300 cursor-not-allowed opacity-50"
                    : "bg-white text-slate-700 hover:bg-blue-600 hover:text-white shadow-lg hover:shadow-xl hover:scale-110"
                }`}
              >
                <ChevronRight size={24} />
              </button>
            </>
          )}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20">
            <p className="text-slate-400 text-lg">No portfolio items found in this category.</p>
          </div>
        )}

        {/* Pagination Dots Indicator */}
        {filteredItems.length > itemsPerPage && (
          <div className="flex items-center justify-center gap-2 mt-12">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`transition-all duration-300 rounded-full ${
                  currentPage === page
                    ? "w-8 h-2 bg-blue-600"
                    : "w-2 h-2 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            ))}
          </div>
        )}

        {/* Page Info */}
        {filteredItems.length > 0 && (
          <div className="text-center mt-6">
            <p className="text-sm text-slate-500">
              Showing <span className="font-bold text-slate-700">{startIndex + 1}</span> to{" "}
              <span className="font-bold text-slate-700">{Math.min(endIndex, filteredItems.length)}</span> of{" "}
              <span className="font-bold text-slate-700">{filteredItems.length}</span> items
            </p>
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
            >
              {/* Modal Content */}
              <div className="p-8 space-y-6">
                {/* Header */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold">
                      {selectedItem.category}
                    </span>
                    <button
                      onClick={() => setSelectedItem(null)}
                      className="text-slate-400 hover:text-slate-600 text-2xl font-bold"
                    >
                      ×
                    </button>
                  </div>
                  
                  <h2 className="text-2xl md:text-3xl font-black text-slate-900">
                    {selectedItem.title}
                  </h2>
                  
                  <div className="flex items-center gap-3 text-sm text-slate-500">
                    <span>{selectedItem.date}</span>
                    {selectedItem.client && (
                      <>
                        <span>•</span>
                        <span>{selectedItem.client}</span>
                      </>
                    )}
                    {selectedItem.productionUrl && (
                      <>
                        <span>•</span>
                        <a 
                          href={selectedItem.productionUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-blue-600 hover:text-blue-700 font-semibold transition-colors"
                        >
                          <ExternalLink size={14} />
                          <span>Visit Website</span>
                        </a>
                      </>
                    )}
                  </div>
                  
                  <p className="text-slate-600 leading-relaxed">
                    {selectedItem.description}
                  </p>
                </div>

                {/* Preview Content */}
                <div className="bg-slate-50 rounded-2xl overflow-hidden">
                  {/* PDF Preview */}
                  {selectedItem.previewType === "pdf" && selectedItem.previewData.pdfUrl && (
                    <iframe
                      src={selectedItem.previewData.pdfUrl}
                      className="w-full h-[500px]"
                      title="PDF Preview"
                    />
                  )}

                  {/* YouTube Preview */}
                  {selectedItem.previewType === "youtube" && selectedItem.previewData.videoId && (
                    <iframe
                      width="100%"
                      height="500"
                      src={`https://www.youtube.com/embed/${selectedItem.previewData.videoId}`}
                      title="YouTube video player"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="border-0"
                    />
                  )}

                  {/* Images Preview */}
                  {selectedItem.previewType === "images" && selectedItem.previewData.images && (
                    <>
                      {/* Tabs for Website Development category */}
                      {selectedItem.category === "Website Development" && (
                        <div className="flex justify-center gap-2 p-4 pb-2 border-b border-slate-200">
                          <button
                            onClick={() => setWebAppImageView("all")}
                            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                              webAppImageView === "all"
                                ? "bg-blue-600 text-white shadow-md"
                                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                            }`}
                          >
                            All Features ({selectedItem.previewData.images.length})
                          </button>
                          <button
                            onClick={() => setWebAppImageView("user")}
                            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                              webAppImageView === "user"
                                ? "bg-blue-600 text-white shadow-md"
                                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                            }`}
                          >
                            User Interface ({selectedItem.previewData.images.filter(img => img.includes("_user")).length})
                          </button>
                          <button
                            onClick={() => setWebAppImageView("admin")}
                            className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${
                              webAppImageView === "admin"
                                ? "bg-orange-600 text-white shadow-md"
                                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                            }`}
                          >
                            Admin Dashboard ({selectedItem.previewData.images.filter(img => img.includes("_admin")).length})
                          </button>
                        </div>
                      )}
                      
                      <div className="grid grid-cols-2 gap-4 p-4">
                        {selectedItem.previewData.images
                          .filter(img => {
                            if (selectedItem.category !== "Website Development") return true
                            if (webAppImageView === "all") return true
                            if (webAppImageView === "user") return img.includes("_user")
                            if (webAppImageView === "admin") return img.includes("_admin")
                            return true
                          })
                          .map((img, idx) => (
                            <div
                              key={idx}
                              className="space-y-2"
                            >
                              <div
                                className="relative group cursor-pointer overflow-hidden rounded-xl"
                                onClick={() => setZoomedImage(img)}
                              >
                                <img
                                  src={img}
                                  alt={`Preview ${idx + 1}`}
                                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                                />
                                
                                {/* Badge for User/Admin */}
                                {selectedItem.category === "Website Development" && (
                                  <div className={`absolute top-2 right-2 px-2 py-1 rounded-md text-[9px] font-bold ${
                                    img.includes("_user") 
                                      ? "bg-blue-500/90 text-white" 
                                      : "bg-orange-500/90 text-white"
                                  }`}>
                                    {img.includes("_user") ? "USER" : "ADMIN"}
                                  </div>
                                )}
                                
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center">
                                  <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 p-2 rounded-full">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-700">
                                      <circle cx="11" cy="11" r="8"></circle>
                                      <path d="m21 21-4.3-4.3"></path>
                                      <line x1="11" x2="11" y1="8" y2="14"></line>
                                      <line x1="8" x2="14" y1="11" y2="11"></line>
                                    </svg>
                                  </div>
                                </div>
                              </div>
                              
                              {/* Page Description */}
                              {selectedItem.pageDescriptions && selectedItem.pageDescriptions[img] && (
                                <p className="text-xs text-slate-600 leading-relaxed px-1">
                                  {selectedItem.pageDescriptions[img]}
                                </p>
                              )}
                            </div>
                          ))}
                      </div>
                    </>
                  )}

                  {/* Code Preview */}
                  {selectedItem.previewType === "code" && selectedItem.previewData.code && (
                    <div className="relative">
                      {/* Copy Button */}
                      <button
                        onClick={handleCopyCode}
                        className="absolute top-4 right-4 z-10 flex items-center gap-2 px-3 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg text-xs font-bold transition-all shadow-lg"
                      >
                        {isCopied ? (
                          <>
                            <Check size={14} />
                            <span>Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy size={14} />
                            <span>Copy Code</span>
                          </>
                        )}
                      </button>
                      
                      {/* Code Block with Scrollbar */}
                      <pre className="p-6 pt-14 text-sm bg-slate-900 text-slate-100 overflow-x-auto overflow-y-auto max-h-[500px] scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-slate-800">
                        <code>{selectedItem.previewData.code}</code>
                      </pre>
                    </div>
                  )}

                  {/* Gallery Preview */}
                  {selectedItem.previewType === "gallery" && selectedItem.previewData.images && (
                    <div className="grid grid-cols-3 gap-3 p-4">
                      {selectedItem.previewData.images.map((img, idx) => (
                        <div
                          key={idx}
                          className="relative group cursor-pointer overflow-hidden rounded-xl"
                          onClick={() => setZoomedImage(img)}
                        >
                          <img
                            src={img}
                            alt={`Gallery ${idx + 1}`}
                            className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all flex items-center justify-center">
                            <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 p-2 rounded-full">
                              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-slate-700">
                                <circle cx="11" cy="11" r="8"></circle>
                                <path d="m21 21-4.3-4.3"></path>
                                <line x1="11" x2="11" y1="8" y2="14"></line>
                                <line x1="8" x2="14" y1="11" y2="11"></line>
                              </svg>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Tools */}
                {selectedItem.tools && (
                  <div className="space-y-2">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Tools Used</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedItem.tools.map((tool, idx) => (
                        <span
                          key={idx}
                          className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium"
                        >
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Features - Only for Website Development */}
                {selectedItem.category === "Website Development" && (
                  <div className="space-y-4 pt-4 border-t border-slate-200">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Features</p>
                    
                    <div className="grid md:grid-cols-2 gap-6">
                      {/* User Interface Features */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                          <h4 className="text-sm font-bold text-slate-700">User Interface</h4>
                        </div>
                        <ul className="space-y-2 text-sm text-slate-600">
                          <li className="flex items-start gap-2">
                            <span className="text-blue-500 mt-1">•</span>
                            <span>Homepage dengan katalog produk</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-blue-500 mt-1">•</span>
                            <span>Login & Register system</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-blue-500 mt-1">•</span>
                            <span>Shop catalog dengan filter & pencarian</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-blue-500 mt-1">•</span>
                            <span>Shopping cart & checkout</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-blue-500 mt-1">•</span>
                            <span>Order history & tracking</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-blue-500 mt-1">•</span>
                            <span>Services information page</span>
                          </li>
                        </ul>
                      </div>

                      {/* Admin Dashboard Features */}
                      <div className="space-y-3">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                          <h4 className="text-sm font-bold text-slate-700">Admin Dashboard</h4>
                        </div>
                        <ul className="space-y-2 text-sm text-slate-600">
                          <li className="flex items-start gap-2">
                            <span className="text-orange-500 mt-1">•</span>
                            <span>Dashboard dengan statistik bisnis</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-orange-500 mt-1">•</span>
                            <span>Kanban board untuk manajemen produksi</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-orange-500 mt-1">•</span>
                            <span>Order & payment management</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-orange-500 mt-1">•</span>
                            <span>User & role management</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-orange-500 mt-1">•</span>
                            <span>Discount & promo management</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-orange-500 mt-1">•</span>
                            <span>Homepage settings & content management</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-orange-500 mt-1">•</span>
                            <span>Production workflow monitoring</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-orange-500 mt-1">•</span>
                            <span>Vendor management system</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-orange-500 mt-1">•</span>
                            <span>DTF & Material calculator tools</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Image Zoom Modal */}
      <AnimatePresence>
        {zoomedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[999] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-10 cursor-zoom-out"
            onClick={() => setZoomedImage(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setZoomedImage(null)}
                className="absolute -top-12 right-0 text-white hover:text-blue-400 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 6 6 18"></path>
                  <path d="m6 6 12 12"></path>
                </svg>
              </button>

              <div className="relative w-full h-full overflow-hidden rounded-lg">
                <img
                  src={zoomedImage}
                  alt="Zoomed Portfolio Image"
                  className="w-full h-full object-contain transition-transform duration-500 hover:scale-150 cursor-move"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
