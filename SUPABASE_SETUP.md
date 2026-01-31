# Supabase Setup Instructions

## ⚠️ CRITICAL STEPS - Do These First!

### Step 1: Run Database Schema

**PENTING: Jalankan ini SEBELUM register user pertama!**

1. Buka **Supabase Dashboard** → Project `personal-finance`
2. Klik **SQL Editor** di sidebar kiri
3. Klik **+ New Query**
4. Copy **SELURUH ISI** file `supabase/schema.sql` dari project ini
5. Paste ke SQL Editor
6. Klik **Run** (atau Ctrl+Enter)
7. Tunggu sampai muncul "Success. No rows returned"

### Step 2: Disable Email Confirmation (Development Only)

1. Klik **Authentication** di sidebar
2. Klik tab **Providers**
3. Klik **Email** provider
4. Scroll ke bawah, cari **"Confirm email"**
5. **TOGGLE OFF** (matikan)
6. Klik **Save**

### Step 3: Verify API Keys

1. Klik **Settings** (⚙️) → **API**
2. Pastikan `NEXT_PUBLIC_SUPABASE_URL` sesuai dengan **Project URL**
3. Pastikan `NEXT_PUBLIC_SUPABASE_ANON_KEY` sesuai dengan **anon public** key
   - Key ini panjang dan dimulai dengan `eyJ...`
   - BUKAN yang dimulai dengan `sb_publishable_...`
4. Update `.env.local` jika perlu
5. **Restart dev server** (Ctrl+C lalu `npm run dev`)

## 2. Verifikasi Setup

Setelah menjalankan SQL, cek di **Table Editor**:

- ✅ Table `categories` ada
- ✅ Table `transactions` ada
- ✅ Kedua table memiliki RLS (Row Level Security) enabled

### Cek Trigger (PENTING!)

Di SQL Editor, jalankan query ini untuk memastikan trigger ada:

```sql
SELECT
  trigger_name,
  event_object_table,
  action_statement
FROM information_schema.triggers
WHERE trigger_name = 'on_auth_user_created';
```

Harusnya muncul 1 row dengan:

- `trigger_name`: on_auth_user_created
- `event_object_table`: users
- `action_statement`: EXECUTE FUNCTION public.create_default_categories()

## 3. Test Registration

1. Buka http://localhost:3000/register
2. Register dengan:
   - Email: test@example.com
   - Password: minimal 6 karakter
3. Jika berhasil → otomatis redirect ke dashboard
4. Check **Table Editor** → `categories` table
5. Seharusnya ada **12 default categories** untuk user baru

## Troubleshooting

### ❌ Error: "Database error saving new user"

**Penyebab:** SQL schema belum dijalankan atau trigger gagal.

**Solusi:**

1. Pastikan Step 1 sudah dilakukan (run schema.sql)
2. Cek apakah trigger ada (lihat section "Cek Trigger" di atas)
3. Jika trigger tidak ada, jalankan ulang schema.sql
4. Hapus user yang error di **Authentication** → **Users** (jika ada)
5. Coba register lagi

### ❌ Error: "Email confirmation required"

**Solusi:** Matikan email confirmation (Step 2)

### ❌ Error: "relation 'categories' does not exist"

**Solusi:** Jalankan SQL schema (Step 1)

### ❌ Error: "new row violates row-level security policy"

**Solusi:**

- RLS policies belum dibuat
- Jalankan ulang seluruh schema.sql
- Pastikan tidak ada error saat run SQL

### ❌ Tidak ada default categories setelah register

**Solusi:**

1. Cek apakah trigger berjalan dengan query di section "Cek Trigger"
2. Jika tidak ada, jalankan ulang bagian trigger di schema.sql
3. Delete user lama di Authentication → Users
4. Register user baru lagi

### ❌ Invalid API Key

**Solusi:**

1. Verifikasi di Settings → API bahwa key benar
2. Pastikan menggunakan **anon public** key (bukan service_role!)
3. Update `.env.local`
4. **RESTART dev server**

## Production Settings

Untuk production:

1. **AKTIFKAN KEMBALI** email confirmation
2. Setup email templates di Supabase → Authentication → Email Templates
3. Configure custom SMTP atau gunakan built-in Supabase email
4. Tambahkan Site URL dan Redirect URLs di Authentication → URL Configuration
