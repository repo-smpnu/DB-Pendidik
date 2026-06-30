-- SCHEMA DATABASE GURU & STAF SEKOLAH (SUPABASE POSTGRES)
-- Dibuat oleh Tabbit untuk Sistem Administrasi Sekolah Modern

-- 1. Membuat tabel 'teachers_staff'
CREATE TABLE IF NOT EXISTS public.teachers_staff (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    nip VARCHAR(50) UNIQUE, -- Nomor Induk Pegawai (bisa null untuk honorer/magang)
    nama_lengkap VARCHAR(255) NOT NULL,
    jenis_kelamin VARCHAR(20) CHECK (jenis_kelamin IN ('Laki-laki', 'Perempuan')) NOT NULL,
    tipe VARCHAR(50) CHECK (tipe IN ('Guru', 'Staf Administrasi')) NOT NULL,
    jabatan VARCHAR(100) NOT NULL, -- Contoh: 'Guru Matematika', 'Staf TU', 'Kepala Tata Usaha', 'Bendahara'
    status_kepegawaian VARCHAR(50) CHECK (status_kepegawaian IN ('PNS', 'PPPK', 'Honor Komite', 'Honor Daerah', 'Magang')) NOT NULL,
    email VARCHAR(255) UNIQUE,
    no_telp VARCHAR(20),
    alamat TEXT,
    tanggal_lahir DATE,
    tanggal_masuk DATE DEFAULT CURRENT_DATE,
    status_aktif BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- 2. Aktifkan Row-Level Security (RLS) agar data aman
ALTER TABLE public.teachers_staff ENABLE ROW LEVEL SECURITY;

-- 3. Membuat policy untuk akses tabel (Akses Publik / API Key untuk kemudahan demo/aplikasi administrasi internal)
-- Anda dapat memperketat ini menggunakan otentikasi Supabase Auth nanti.
CREATE POLICY "Enable read access for all users" ON public.teachers_staff
    FOR SELECT USING (true);

CREATE POLICY "Enable insert access for all users" ON public.teachers_staff
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable update access for all users" ON public.teachers_staff
    FOR UPDATE USING (true);

CREATE POLICY "Enable delete access for all users" ON public.teachers_staff
    FOR DELETE USING (true);

-- 4. Membuat fungsi & trigger untuk pembaruan updated_at otomatis
CREATE OR REPLACE FUNCTION update_modified_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_teachers_staff_modtime
    BEFORE UPDATE ON public.teachers_staff
    FOR EACH ROW
    EXECUTE PROCEDURE update_modified_column();

-- 5. Menambahkan Indeks untuk Performa Pencarian Administrasi
CREATE INDEX IF NOT EXISTS idx_teachers_staff_nip ON public.teachers_staff(nip);
CREATE INDEX IF NOT EXISTS idx_teachers_staff_nama ON public.teachers_staff(nama_lengkap);
CREATE INDEX IF NOT EXISTS idx_teachers_staff_tipe ON public.teachers_staff(tipe);
CREATE INDEX IF NOT EXISTS idx_teachers_staff_status ON public.teachers_staff(status_aktif);

-- 6. Memasukkan Data Sampel / Dummy Data yang Realistis (Bahasa Indonesia)
INSERT INTO public.teachers_staff (nip, nama_lengkap, jenis_kelamin, tipe, jabatan, status_kepegawaian, email, no_telp, alamat, tanggal_lahir, tanggal_masuk, status_aktif)
VALUES
('455974675130283', 'Aditya Muhamad Tarsidi, S.Pd', 'Laki-laki', 'Guru', 'Kepala Sekolah & Guru MTK', 'Honor', 'aditiyatar.34@gmail.com', '6285900013100', 'Babakan Ciwaringin', '2000-01-01', '2023-07-01', true),
('4359766667137053', 'Moh. Nur Arrouf, M.H', 'Laki-laki', 'Guru', 'Guru PAI', 'Honor', 'nurarrouf@gmail.com', '6281546794747', 'Babakan Ciwaringin', '2000-01-01', '2023-07-01', true),
('5757777678130162', 'H. Nanang Agus Mahrus, S.Pd', 'Laki-laki', 'Guru', 'Guru Ke-Nu-an', 'Honor', 'nanangagusmahrus2504@gmail.com', '6285314491934', 'Babakan Ciwaringin', '2000-01-01', '2024-07-01', true),
('8357780681230013', 'Nurus Sya''bani, S.Pd', 'Perempuan', 'Guru', 'Guru IPA & BK', 'Honor', 'syabaninurus@gmail.com', '6283842587227', 'Babakan Ciwaringin', '2000-01-01', '2024-07-01', true),
('5241776677130233', 'M. Iqbal Shohilin, M.Pd', 'Laki-laki', 'Guru', 'Bendahara, Guru PKN & PJOK', 'Honor', 'bad090998@gmail.com', '62895364427710', 'Babakan Ciwaringin', '2000-01-01', '2023-07-01', true),
('0234777678230193', 'Dila Fadila, S.Pd', 'Perempuan', 'Guru', 'Guru IPS & BK', 'Honor', 'difadilaa2@gmail.com', '6281546812820', 'Babakan Ciwaringin', '2000-01-01', '2023-07-01', true),
('324679680130053', 'Ahmad Asy''ari', 'Laki-laki', 'Staf Administrasi', 'Staff TU & Guru TIK', 'Honor', 'asyari.admkk@gmail.com', '6289657572041', 'Babakan Ciwaringin', '2000-01-01', '2023-07-01', true),
('655679680230052', 'Nida Layalin, S.Pd', 'Perempuan', 'Guru', 'Guru Bahasa Indonesia', 'Honor', 'nidalayalin02@gmail.com', '6281573623516', 'Babakan Ciwaringin', '2000-01-01', '2024-07-01', true),
('5137778679230123', 'Neng Izza Azimaturrohmah, S.Pd', 'Perempuan', 'Guru', 'Guru Bahasa Inggris 7', 'Honor', 'nengizza4@gmail.com', '6283192669435', 'Babakan Ciwaringin', '2000-01-01', '2024-07-01', true),
('1436768669230303', 'Titin Rahayu, S.Pd', 'Perempuan', 'Guru', 'Guru Bahasa Inggris 8', 'Honor', 'dheneirarahayu037@gmail.com', '6289659869644', 'Babakan Ciwaringin', '2000-01-01', '2024-07-01', true),
(NULL, 'Abdul Muhyi, S.Pd', 'Laki-laki', 'Guru', 'Guru Tahfidz & BK', 'Honor', 'moehyi0227@gmail.com', '6283875398414', 'Babakan Ciwaringin', '2000-01-01', '2023-07-01', true),
('4233773674130313', 'Sokhibul Imam, M.H', 'Laki-laki', 'Guru', 'Waka Kesiswaan & Guru Metode Auzan', 'Honor', 'sokhibulimam1995@gmail.com', '6285923198209', 'Babakan Ciwaringin', '2000-01-01', '2024-07-01', true),
(NULL, 'Siti Mulkiyah, S.Ag', 'Perempuan', 'Guru', 'Guru Piket & Tahfidz', 'Honor', 'sitimulkiyah956@gmail.com', '6289678159583', 'Babakan Ciwaringin', '2000-01-01', '2024-07-01', true),
(NULL, 'Iis Istiqomah, S.Pd', 'Perempuan', 'Guru', 'Guru Piket', 'Honor', NULL, NULL, 'Babakan Ciwaringin', '2000-01-01', '2025-07-01', true)
ON CONFLICT (nip) DO NOTHING;