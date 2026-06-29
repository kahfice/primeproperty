# PRIME PROPERTY WEB PLATFORM & INTERNAL AGENT PORTAL

Buatkan aplikasi web fullstack modern menggunakan:

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- shadcn/ui
- Supabase (Database + Authentication)
- React Hook Form + Zod Validation
- TanStack Table
- Zustand (state management ringan)
- Server Actions / Route Handlers
- Deploy di Vercel

## Tujuan Sistem

Membangun website Prime Property yang terdiri dari:

1. Website Publik
   - Landing Page
   - About Us
   - Contact Us

2. Internal Agent Portal
   - Login Agent
   - Dashboard Listing Properti
   - Detail Properti
   - CRUD Properti (Superadmin)
   - Manajemen Admin (Superadmin)

---

# BRANDING

## Color Palette

Primary Black
#1A1A1A

Accent Gold
#C9A961

Accent Red
#B33A3A

White
#FFFFFF

Soft Gray
#F5F5F5

## Typography

- Font: Inter atau Geist
- Heading: Bold
- Body: Regular

## Design Rules

- Compact
- Clean
- Professional
- Corporate Real Estate Style
- Mobile First
- Responsive

Breakpoints:

- Mobile ≤ 640px
- Tablet ≤ 1024px
- Desktop ≥ 1024px

Grid spacing:

- 4px
- 8px
- 16px
- 24px
- 32px

Tidak ada upload gambar properti.

Semua listing berbasis data tabular.

---

# PUBLIC WEBSITE

## Header

Sticky Header

Menu:

- Logo
- Beranda
- Tentang Kami
- Kontak

Button kanan:

"Login Agent"

Style:

- Border Gold
- Background transparent

---

# LANDING PAGE

## Hero Section

Background:
#1A1A1A

Konten:

Headline:
"Prime Property"

Subheadline:
"Solusi Properti Terpercaya untuk Investasi dan Hunian"

CTA Button:
"Lihat Properti"

CTA Style:

Background:
#C9A961

Text:
#1A1A1A

---

## Properti Unggulan

Tampilkan maksimal 6 properti.

Read Only.

Card berisi:

- Nama Properti
- Kawasan
- Tipe
- Harga
- Status

---

## Mengapa Prime Property

Tampilkan 4 value proposition:

- Properti Terverifikasi
- Lokasi Strategis
- Harga Kompetitif
- Tim Profesional

Gunakan icon modern.

---

## Footer

Menampilkan:

- Logo
- Telepon
- WhatsApp
- Email

Link:

- Tentang Kami
- Kontak

---

# ABOUT US

Halaman berisi:

## Profil Perusahaan

Deskripsi Prime Property.

## Visi

## Misi

## Nilai Perusahaan

Layout:

Desktop:
2 Kolom

- Teks
- Visual / Quote

Mobile:
Single Column

Tidak ada interaksi kompleks.

---

# CONTACT US

## Informasi Kontak

Tampilkan:

- Alamat
- Telepon
- Email
- WhatsApp

Tambahkan tombol WhatsApp.

Opsional:

Google Maps Embed.

---

## Contact Form

Field:

- Nama
- Email
- Nomor HP
- Pesan

Validasi:

- Semua wajib
- Email valid
- Nomor HP minimal 10 digit

Submit:

Simpan ke database Supabase.

Kirim notifikasi email admin.

Tampilkan toast:

"Pesan terkirim, tim kami akan menghubungi Anda."

Tambahkan rate limit:

3 submit / IP / jam.

---

# AUTHENTICATION

Route Login:

/agent/login

Tidak ada registrasi.

Akun dibuat oleh Superadmin.

Gunakan Supabase Auth.

Session:

- HttpOnly Cookie
- SameSite=Lax
- 30 hari

Proteksi brute force:

- 5 gagal login
- Lock 15 menit

---

# ROLE SYSTEM

## Admin

Boleh:

- View Property
- Search Property
- Filter Property
- Detail Property

Tidak boleh:

- Create
- Update
- Delete

---

## Superadmin

Boleh:

- Full CRUD Property
- Create Admin
- Disable Admin
- Enable Admin
- Reset Password
- Audit Log

Authorization wajib dicek di backend.

Jika Admin mengakses endpoint CRUD:

Return:

403 Forbidden

---

# DATABASE DESIGN

## users

id
uuid

email
text

role
enum

- admin
- superadmin

is_active
boolean

created_at
timestamp

---

## properties

id
uuid

nama_property
text

group_name
text nullable

lebar
numeric

panjang
numeric

hadap
text[]

tipe
enum

- ruko
- villa

tingkat
numeric

price
bigint

carport
boolean

status
enum

- in_stock
- sold_out

siap
enum

- siap_huni
- siap_kosong
- siap_huni_renovasi

maps_link
text nullable

kawasan
text[]

unit
text nullable

created_by
uuid

created_at
timestamp

updated_at
timestamp

deleted_at
timestamp nullable

---

## contact_messages

id
uuid

nama
text

email
text

phone
text

message
text

created_at
timestamp

---

## audit_logs

id
uuid

user_id
uuid

action
text

entity
text

entity_id
uuid

old_data
jsonb

new_data
jsonb

created_at
timestamp

---

# DASHBOARD

Route:

/agent/dashboard

---

# PROPERTY LISTING

Gunakan TanStack Table.

Kolom:

- Nama
- Group
- Lebar x Panjang
- Hadap
- Tipe
- Tingkat
- Harga
- Carport
- Status
- Siap
- Kawasan

Pagination:

- 25
- 50
- 100

Default:

50

Sorting:

- Nama
- Harga
- Status
- Tanggal Dibuat

---

# STATUS BADGE

In Stock:
Green

Sold Out:
#B33A3A

Siap Huni:
Gold

Siap Kosong:
Purple

---

# FILTER

Filter harus realtime.

Debounce:

300ms

Filter:

- Kawasan
- Lebar Minimum
- Hadap
- Harga Maksimum
- Tipe
- Status
- Siap
- Carport

Search Bar:

Cari berdasarkan:

- nama_property
- group_name
- kawasan

Filter tersimpan di URL Query Params.

Contoh:

/agent/dashboard?status=in_stock&tipe=ruko

Tambahkan:

- Active Filter Chips
- Reset Filter

---

# PROPERTY DETAIL

Route:

/agent/property/[id]

Tampilkan seluruh field properti.

Layout:

2 Kolom

Jika maps_link tersedia:

Button:

"Buka di Google Maps"

Target:

_blank

---

# CREATE PROPERTY

Hanya Superadmin.

Button:

+ Tambah Properti

Layout:

Grid 2 Kolom

Validasi:

nama_property:
3-100 karakter

lebar:
> 0

panjang:
> 0

max 2 desimal

price:
integer
> 0

tingkat:
1-10

maksimal 1 desimal

maps_link:
harus URL Google Maps

Error inline warna:

#B33A3A

---

# EDIT PROPERTY

Data otomatis prefill.

Tampilkan dirty state indicator.

Catat perubahan ke audit_logs.

---

# DELETE PROPERTY

Soft Delete.

Set:

deleted_at

Modal:

"Yakin hapus properti [nama]? Tindakan ini tidak dapat dibatalkan."

Property yang dihapus tidak tampil pada listing default.

---

# ADMIN MANAGEMENT

Hanya Superadmin.

Fitur:

- List Admin
- Create Admin
- Disable Admin
- Enable Admin
- Reset Password

---

# AUDIT LOG

Tampilkan:

- User
- Action
- Property
- Before
- After
- Timestamp

---

# SECURITY

Implementasikan:

- Middleware Protection
- Role Based Access Control
- CSRF Protection
- Input Sanitization
- XSS Protection
- SQL Injection Prevention

Rate Limit:

Global:
100 request / menit / IP

Auth:
10 request / menit / IP

Password Hash:
bcrypt >= 10

HTTPS Only Production

Secure Cookies

---

# LOCALIZATION

Bahasa Indonesia.

Format Rupiah:

Rp 1.350.000.000

Format Tanggal:

24 Mei 2026

Timezone:

Asia/Jakarta

---

# SEO

Landing Page harus memiliki:

- Metadata lengkap
- Open Graph
- Sitemap
- robots.txt
- Structured Data Organization

---

# PERFORMANCE

Target:

- FCP < 1.5s
- Lighthouse Score > 85
- Search & Filter < 500ms untuk 1000 data properti

---

# DEPLOYMENT

Deployable ke:

- Vercel
- Supabase

Buatkan:

1. Struktur folder lengkap
2. Database schema SQL Supabase
3. RLS Policy Supabase
4. Middleware authentication
5. Dashboard responsive
6. Seluruh source code production-ready