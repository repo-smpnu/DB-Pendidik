'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { supabase } from '../lib/supabaseClient';

// ─── CONSTANTS ────────────────────────────────────────────────────────────────
const STATUS_OPTIONS = ['PNS', 'PPPK', 'Honor Komite', 'Honor Daerah', 'Magang'];
const TIPE_OPTIONS = ['Guru', 'Staf Administrasi'];
const GENDER_OPTIONS = ['Laki-laki', 'Perempuan'];

const JABATAN_GURU = [
  'Kepala Sekolah', 'Wakil Kepala Sekolah', 'Guru Kelas',
  'Guru Matematika', 'Guru Bahasa Indonesia', 'Guru Bahasa Inggris',
  'Guru IPA', 'Guru IPS', 'Guru Fisika', 'Guru Kimia', 'Guru Biologi',
  'Guru Sejarah', 'Guru Geografi', 'Guru Ekonomi', 'Guru PKn',
  'Guru Agama', 'Guru Seni Budaya', 'Guru Olahraga & Penjaskes',
  'Guru TIK / Informatika', 'Guru BK / Konseling', 'Guru Prakarya', 'Wali Kelas',
];
const JABATAN_STAF = [
  'Kepala Tata Usaha', 'Staf Tata Usaha', 'Bendahara Sekolah',
  'Operator Dapodik & IT', 'Staf Perpustakaan', 'Laboran IPA', 'Laboran Komputer',
  'Resepsionis & Administrasi Umum', 'Staf Kesiswaan', 'Staf Kurikulum',
  'Staf Sarpras', 'Guru Piket', 'Keamanan (Security)', 'Penjaga Sekolah', 'Petugas Kebersihan', 'Pengemudi',
];

const EMPTY_FORM = {
  nip: '', nama_lengkap: '', jenis_kelamin: 'Laki-laki',
  tipe: 'Guru', jabatan: 'Guru Kelas', status_kepegawaian: 'PNS',
  email: '', no_telp: '', alamat: '', tanggal_lahir: '', tanggal_masuk: '',
  status_aktif: true,
};

// Demo Mode credentials (only active when Supabase not configured)
const DEMO_ADMIN_EMAIL = 'admin@sekolah.sch.id';
const DEMO_ADMIN_PASSWORD = 'admin123';

// ─── DUMMY DATA (shown when Supabase is not yet configured) ───────────────────
const DUMMY_DATA = [
  {
    id: '1',
    nip: '455974675130283',
    nama_lengkap: 'Aditya Muhamad Tarsidi, S.Pd',
    jenis_kelamin: 'Laki-laki',
    tipe: 'Guru',
    jabatan: 'Kepala Sekolah & Guru MTK',
    status_kepegawaian: 'Honor',
    email: 'aditiyatar.34@gmail.com',
    no_telp: '6285900013100',
    alamat: 'Babakan Ciwaringin',
    tanggal_lahir: '2000-01-01',
    tanggal_masuk: '2023-07-01',
    status_aktif: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    nip: '4359766667137053',
    nama_lengkap: 'Moh. Nur Arrouf, M.H',
    jenis_kelamin: 'Laki-laki',
    tipe: 'Guru',
    jabatan: 'Guru PAI',
    status_kepegawaian: 'Honor',
    email: 'nurarrouf@gmail.com',
    no_telp: '6281546794747',
    alamat: 'Babakan Ciwaringin',
    tanggal_lahir: '2000-01-01',
    tanggal_masuk: '2023-07-01',
    status_aktif: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '3',
    nip: '5757777678130162',
    nama_lengkap: 'H. Nanang Agus Mahrus, S.Pd',
    jenis_kelamin: 'Laki-laki',
    tipe: 'Guru',
    jabatan: 'Guru Ke-Nu-an',
    status_kepegawaian: 'Honor',
    email: 'nanangagusmahrus2504@gmail.com',
    no_telp: '6285314491934',
    alamat: 'Babakan Ciwaringin',
    tanggal_lahir: '2000-01-01',
    tanggal_masuk: '2024-07-01',
    status_aktif: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '4',
    nip: '8357780681230013',
    nama_lengkap: 'Nurus Sya\'bani, S.Pd',
    jenis_kelamin: 'Perempuan',
    tipe: 'Guru',
    jabatan: 'Guru IPA & BK',
    status_kepegawaian: 'Honor',
    email: 'syabaninurus@gmail.com',
    no_telp: '6283842587227',
    alamat: 'Babakan Ciwaringin',
    tanggal_lahir: '2000-01-01',
    tanggal_masuk: '2024-07-01',
    status_aktif: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '5',
    nip: '5241776677130233',
    nama_lengkap: 'M. Iqbal Shohilin, M.Pd',
    jenis_kelamin: 'Laki-laki',
    tipe: 'Guru',
    jabatan: 'Bendahara, Guru PKN & PJOK',
    status_kepegawaian: 'Honor',
    email: 'bad090998@gmail.com',
    no_telp: '62895364427710',
    alamat: 'Babakan Ciwaringin',
    tanggal_lahir: '2000-01-01',
    tanggal_masuk: '2023-07-01',
    status_aktif: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '6',
    nip: '0234777678230193',
    nama_lengkap: 'Dila Fadila, S.Pd',
    jenis_kelamin: 'Perempuan',
    tipe: 'Guru',
    jabatan: 'Guru IPS & BK',
    status_kepegawaian: 'Honor',
    email: 'difadilaa2@gmail.com',
    no_telp: '6281546812820',
    alamat: 'Babakan Ciwaringin',
    tanggal_lahir: '2000-01-01',
    tanggal_masuk: '2023-07-01',
    status_aktif: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '7',
    nip: '324679680130053',
    nama_lengkap: 'Ahmad Asy\'ari',
    jenis_kelamin: 'Laki-laki',
    tipe: 'Staf Administrasi',
    jabatan: 'Staff TU & Guru TIK',
    status_kepegawaian: 'Honor',
    email: 'asyari.admkk@gmail.com',
    no_telp: '6289657572041',
    alamat: 'Babakan Ciwaringin',
    tanggal_lahir: '2000-01-01',
    tanggal_masuk: '2023-07-01',
    status_aktif: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '8',
    nip: '655679680230052',
    nama_lengkap: 'Nida Layalin, S.Pd',
    jenis_kelamin: 'Perempuan',
    tipe: 'Guru',
    jabatan: 'Guru Bahasa Indonesia',
    status_kepegawaian: 'Honor',
    email: 'nidalayalin02@gmail.com',
    no_telp: '6281573623516',
    alamat: 'Babakan Ciwaringin',
    tanggal_lahir: '2000-01-01',
    tanggal_masuk: '2024-07-01',
    status_aktif: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '9',
    nip: '5137778679230123',
    nama_lengkap: 'Neng Izza Azimaturrohmah, S.Pd',
    jenis_kelamin: 'Perempuan',
    tipe: 'Guru',
    jabatan: 'Guru Bahasa Inggris 7',
    status_kepegawaian: 'Honor',
    email: 'nengizza4@gmail.com',
    no_telp: '6283192669435',
    alamat: 'Babakan Ciwaringin',
    tanggal_lahir: '2000-01-01',
    tanggal_masuk: '2024-07-01',
    status_aktif: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '10',
    nip: '1436768669230303',
    nama_lengkap: 'Titin Rahayu, S.Pd',
    jenis_kelamin: 'Perempuan',
    tipe: 'Guru',
    jabatan: 'Guru Bahasa Inggris 8',
    status_kepegawaian: 'Honor',
    email: 'dheneirarahayu037@gmail.com',
    no_telp: '6289659869644',
    alamat: 'Babakan Ciwaringin',
    tanggal_lahir: '2000-01-01',
    tanggal_masuk: '2024-07-01',
    status_aktif: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '11',
    nip: null,
    nama_lengkap: 'Abdul Muhyi, S.Pd',
    jenis_kelamin: 'Laki-laki',
    tipe: 'Guru',
    jabatan: 'Guru Tahfidz & BK',
    status_kepegawaian: 'Honor',
    email: 'moehyi0227@gmail.com',
    no_telp: '6283875398414',
    alamat: 'Babakan Ciwaringin',
    tanggal_lahir: '2000-01-01',
    tanggal_masuk: '2023-07-01',
    status_aktif: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '12',
    nip: '4233773674130313',
    nama_lengkap: 'Sokhibul Imam, M.H',
    jenis_kelamin: 'Laki-laki',
    tipe: 'Guru',
    jabatan: 'Waka Kesiswaan & Guru Metode Auzan',
    status_kepegawaian: 'Honor',
    email: 'sokhibulimam1995@gmail.com',
    no_telp: '6285923198209',
    alamat: 'Babakan Ciwaringin',
    tanggal_lahir: '2000-01-01',
    tanggal_masuk: '2024-07-01',
    status_aktif: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '13',
    nip: null,
    nama_lengkap: 'Siti Mulkiyah, S.Ag',
    jenis_kelamin: 'Perempuan',
    tipe: 'Guru',
    jabatan: 'Guru Piket & Tahfidz',
    status_kepegawaian: 'Honor',
    email: 'sitimulkiyah956@gmail.com',
    no_telp: '6289678159583',
    alamat: 'Babakan Ciwaringin',
    tanggal_lahir: '2000-01-01',
    tanggal_masuk: '2024-07-01',
    status_aktif: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '14',
    nip: '7453774675130302',
    nama_lengkap: 'Muhammad Firdaus, S.Ag',
    jenis_kelamin: 'Laki-laki',
    tipe: 'Guru',
    jabatan: 'Waka Kurikulum',
    status_kepegawaian: 'Honor',
    email: 'firdauss.mu@gmail.com',
    no_telp: '6282219161247',
    alamat: 'Babakan Ciwaringin',
    tanggal_lahir: '2000-01-01',
    tanggal_masuk: '2023-07-01',
    status_aktif: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '15',
    nip: null,
    nama_lengkap: 'Iis Istiqomah',
    jenis_kelamin: 'Perempuan',
    tipe: 'Guru',
    jabatan: 'Guru Piket',
    status_kepegawaian: 'Honor',
    email: null,
    no_telp: null,
    alamat: 'Babakan Ciwaringin',
    tanggal_lahir: '2000-01-01',
    tanggal_masuk: '2025-07-01',
    status_aktif: true,
    created_at: '2024-01-01T00:00:00Z'
  }
];

// ─── HELPER COMPONENTS ────────────────────────────────────────────────────────
function Badge({ variant, children }) {
  const styles = {
    guru: 'bg-blue-100 text-blue-700 border border-blue-200',
    staf: 'bg-purple-100 text-purple-700 border border-purple-200',
    pns: 'bg-green-100 text-green-700 border border-green-200',
    pppk: 'bg-teal-100 text-teal-700 border border-teal-200',
    honor: 'bg-orange-100 text-orange-700 border border-orange-200',
    magang: 'bg-yellow-100 text-yellow-700 border border-yellow-200',
    active: 'bg-emerald-100 text-emerald-700 border border-emerald-200',
    inactive: 'bg-red-100 text-red-600 border border-red-200',
    laki: 'bg-sky-100 text-sky-700 border border-sky-200',
    perempuan: 'bg-pink-100 text-pink-700 border border-pink-200',
  };
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${styles[variant] || 'bg-slate-100 text-slate-600 border border-slate-200'}`}>
      {children}
    </span>
  );
}

function StatCard({ icon, label, value, color, sub }) {
  const colors = {
    blue: 'bg-blue-600', purple: 'bg-purple-600', green: 'bg-green-600',
    orange: 'bg-orange-500', red: 'bg-red-500', teal: 'bg-teal-600',
  };
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-3 sm:p-5 flex items-center gap-3 sm:gap-4 hover:shadow-md transition-shadow">
      <div className={`w-10 h-10 sm:w-12 sm:h-12 ${colors[color] || 'bg-slate-500'} rounded-xl flex items-center justify-center text-white text-lg sm:text-xl shrink-0`}>
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">{label}</p>
        <p className="text-xl sm:text-2xl font-bold text-slate-800">{value}</p>
        {sub && <p className="text-xs text-slate-400 mt-0.5 truncate">{sub}</p>}
      </div>
    </div>
  );
}

function InputField({ label, required, children, hint }) {
  return (
    <div>
      <label className="block text-sm font-medium text-slate-700 mb-1">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      {children}
      {hint && <p className="text-xs text-slate-400 mt-1">{hint}</p>}
    </div>
  );
}

function SelectCtrl({ value, onChange, options, placeholder, className = '' }) {
  return (
    <select
      value={value}
      onChange={onChange}
      className={`w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-slate-800 ${className}`}
    >
      {placeholder && <option value="">{placeholder}</option>}
      {options.map(o => (
        <option key={typeof o === 'string' ? o : o.value} value={typeof o === 'string' ? o : o.value}>
          {typeof o === 'string' ? o : o.label}
        </option>
      ))}
    </select>
  );
}

function InputCtrl({ value, onChange, type = 'text', placeholder, className = '', disabled = false, onKeyDown }) {
  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={disabled}
      onKeyDown={onKeyDown}
      className={`w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-slate-800 disabled:bg-slate-50 disabled:text-slate-400 ${className}`}
    />
  );
}

function Textarea({ value, onChange, placeholder, rows = 3 }) {
  return (
    <textarea
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      rows={rows}
      className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white text-slate-800 resize-none"
    />
  );
}

// ─── LOGIN MODAL ──────────────────────────────────────────────────────────────
function LoginModal({ isOpen, onClose, onLoginSuccess, isConnected }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      setEmail('');
      setPassword('');
      setError('');
      setShowPass(false);
    }
  }, [isOpen]);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      setError('Email dan kata sandi wajib diisi.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Format email tidak valid.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      if (!isConnected) {
        // Demo Mode: check hardcoded credentials
        await new Promise(r => setTimeout(r, 600));
        if (email === DEMO_ADMIN_EMAIL && password === DEMO_ADMIN_PASSWORD) {
          onLoginSuccess({ email, id: 'demo-admin', isDemoAdmin: true });
        } else {
          setError('Email atau kata sandi salah. (Demo: admin@sekolah.sch.id / admin123)');
        }
      } else {
        // Production: use Supabase Auth
        const { data, error: authError } = await supabase.auth.signInWithPassword({ email, password });
        if (authError) throw authError;
        onLoginSuccess(data.user);
      }
    } catch (err) {
      setError(err.message || 'Login gagal. Periksa kembali email dan kata sandi Anda.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden">
        {/* Decorative header */}
        <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 px-8 pt-10 pb-8 text-white text-center relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-white rounded-full" />
            <div className="absolute -bottom-10 -right-10 w-56 h-56 bg-white rounded-full" />
          </div>
          <div className="relative">
            <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4 shadow-lg backdrop-blur-sm border border-white/30">
              🔐
            </div>
            <h2 className="text-2xl font-bold tracking-tight">Login Administrator</h2>
            <p className="text-blue-200 text-sm mt-1.5">Sistem Database Guru & Staf Sekolah</p>
          </div>
        </div>

        {/* Form */}
        <div className="px-8 py-7 space-y-4">
          {/* Demo Mode hint */}
          {!isConnected && (
            <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-3 flex gap-3 items-start">
              <span className="text-amber-500 text-lg shrink-0">💡</span>
              <div>
                <p className="text-xs font-semibold text-amber-800">Mode Demo Aktif</p>
                <p className="text-xs text-amber-700 mt-0.5">
                  Email: <code className="bg-amber-100 px-1 py-0.5 rounded font-mono">admin@sekolah.sch.id</code><br />
                  Kata Sandi: <code className="bg-amber-100 px-1 py-0.5 rounded font-mono">admin123</code>
                </p>
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email Administrator</label>
            <InputCtrl
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="admin@sekolah.sch.id"
              disabled={loading}
              onKeyDown={e => e.key === 'Enter' && handleLogin()}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Kata Sandi</label>
            <div className="relative">
              <InputCtrl
                type={showPass ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Masukkan kata sandi"
                disabled={loading}
                className="pr-11"
                onKeyDown={e => e.key === 'Enter' && handleLogin()}
              />
              <button
                type="button"
                onClick={() => setShowPass(s => !s)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors text-base"
                tabIndex={-1}
              >
                {showPass ? '🙈' : '👁️'}
              </button>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex gap-2 items-start">
              <span className="text-red-500 shrink-0 mt-0.5">❌</span>
              <p className="text-sm text-red-700 font-medium">{error}</p>
            </div>
          )}

          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 disabled:opacity-60 text-white text-sm font-bold py-3 rounded-xl transition-all shadow-md hover:shadow-lg flex items-center justify-center gap-2 mt-2"
          >
            {loading ? (
              <>
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Memverifikasi...
              </>
            ) : (
              <>🔑 Masuk sebagai Administrator</>
            )}
          </button>

          <p className="text-center text-xs text-slate-400 pt-1">
            Pengunjung biasa hanya dapat <strong>melihat</strong> data. Login diperlukan untuk menambah, mengedit, atau menghapus data pegawai.
          </p>
        </div>
      </div>
    </div>
  );
}

// ─── MODAL COMPONENT ─────────────────────────────────────────────────────────
function Modal({ isOpen, onClose, title, children, size = 'lg' }) {
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;
  const sizeClass = size === 'xl' ? 'max-w-3xl' : size === 'sm' ? 'max-w-sm' : 'max-w-2xl';
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative bg-white rounded-2xl shadow-2xl w-full ${sizeClass} max-h-[92vh] flex flex-col`}>
        <div className="flex items-center justify-between px-4 sm:px-6 py-4 border-b border-slate-100">
          <h2 className="text-base sm:text-lg font-semibold text-slate-800 pr-2">{title}</h2>
          <button onClick={onClose} className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 transition-colors text-lg font-bold shrink-0">×</button>
        </div>
        <div className="overflow-y-auto flex-1 px-4 sm:px-6 py-4 sm:py-5">{children}</div>
      </div>
    </div>
  );
}

// ─── DETAIL VIEW MODAL ────────────────────────────────────────────────────────
function DetailModal({ person, onClose, onEdit, onDelete, isAdmin }) {
  if (!person) return null;
  const field = (label, value) => (
    <div className="py-2.5 border-b border-slate-50 last:border-0">
      <p className="text-xs font-medium text-slate-400 uppercase tracking-wide mb-0.5">{label}</p>
      <p className="text-sm text-slate-700 font-medium">{value || <span className="text-slate-300 italic">—</span>}</p>
    </div>
  );
  const formatDate = (d) => d ? new Date(d).toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' }) : null;

  return (
    <Modal isOpen={!!person} onClose={onClose} title="Detail Pegawai" size="xl">
      <div className="flex items-center gap-3 mb-5 pb-4 border-b border-slate-100">
        <div className={`w-12 h-12 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center text-xl sm:text-2xl font-bold text-white shadow shrink-0 ${person.tipe === 'Guru' ? 'bg-gradient-to-br from-blue-500 to-blue-700' : 'bg-gradient-to-br from-purple-500 to-purple-700'}`}>
          {person.nama_lengkap.charAt(0)}
        </div>
        <div className="min-w-0">
          <h3 className="text-base sm:text-xl font-bold text-slate-800 leading-snug">{person.nama_lengkap}</h3>
          <p className="text-slate-500 text-xs sm:text-sm mt-0.5 truncate">{person.jabatan}</p>
          <div className="flex gap-1.5 mt-2 flex-wrap">
            <Badge variant={person.tipe === 'Guru' ? 'guru' : 'staf'}>{person.tipe}</Badge>
            <Badge variant={person.status_aktif ? 'active' : 'inactive'}>{person.status_aktif ? '✓ Aktif' : '✗ Tidak Aktif'}</Badge>
            <Badge variant={person.jenis_kelamin === 'Laki-laki' ? 'laki' : 'perempuan'}>{person.jenis_kelamin}</Badge>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8">
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Data Pribadi</p>
          {field('NUPTK', person.nip)}
          {field('Tanggal Lahir', formatDate(person.tanggal_lahir))}
          {field('Jenis Kelamin', person.jenis_kelamin)}
          {field('Alamat', person.alamat)}
        </div>
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Data Kepegawaian</p>
          {field('Tipe', person.tipe)}
          {field('Jabatan', person.jabatan)}
          {field('Status Kepegawaian', person.status_kepegawaian)}
          {field('Tanggal Masuk', formatDate(person.tanggal_masuk))}
        </div>
        <div className="md:col-span-2 mt-2">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Kontak</p>
          <div className="grid grid-cols-2 gap-x-8">
            {field('Email', person.email)}
            {field('No. Telepon', person.no_telp)}
          </div>
        </div>
        <div className="md:col-span-2 mt-2">
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Metadata Sistem</p>
          <div className="grid grid-cols-2 gap-x-8">
            {field('ID Sistem', person.id)}
            {field('Ditambahkan', formatDate(person.created_at))}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-2 mt-5 pt-4 border-t border-slate-100">
        {isAdmin ? (
          <>
            <button onClick={() => onEdit(person)} className="flex-1 min-w-[90px] bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-2.5 rounded-lg transition-colors">✏️ Edit</button>
            <button onClick={() => { if (window.confirm(`Hapus data ${person.nama_lengkap}?`)) { onDelete(person.id); onClose(); } }} className="flex-1 min-w-[90px] bg-red-50 hover:bg-red-100 text-red-600 text-sm font-semibold py-2.5 rounded-lg transition-colors border border-red-200">🗑️ Hapus</button>
          </>
        ) : (
          <div className="flex-1 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2.5 flex items-center gap-2 text-xs sm:text-sm text-amber-700">
            🔒 <span>Login admin untuk mengedit data.</span>
          </div>
        )}
        <button onClick={onClose} className="flex-1 min-w-[80px] bg-slate-100 hover:bg-slate-200 text-slate-600 text-sm font-semibold py-2.5 rounded-lg transition-colors">Tutup</button>
      </div>
    </Modal>
  );
}

// ─── FORM MODAL ───────────────────────────────────────────────────────────────
function FormModal({ isOpen, onClose, onSave, initialData, loading }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      setForm(initialData ? { ...EMPTY_FORM, ...initialData } : EMPTY_FORM);
      setErrors({});
    }
  }, [isOpen, initialData]);

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));
  const jabatanList = form.tipe === 'Guru' ? JABATAN_GURU : JABATAN_STAF;

  const validate = () => {
    const e = {};
    if (!form.nama_lengkap.trim()) e.nama_lengkap = 'Nama wajib diisi';
    if (!form.jabatan) e.jabatan = 'Jabatan wajib dipilih';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Format email tidak valid';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSave = () => { if (validate()) onSave(form); };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={initialData ? '✏️ Edit Data Pegawai' : '➕ Tambah Pegawai Baru'} size="xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <InputField label="Nama Lengkap" required hint="Sertakan gelar jika ada (S.Pd., M.Pd., dll)">
          <InputCtrl value={form.nama_lengkap} onChange={set('nama_lengkap')} placeholder="cth: Siti Rahmawati, S.Pd." />
          {errors.nama_lengkap && <p className="text-xs text-red-500 mt-1">{errors.nama_lengkap}</p>}
        </InputField>
        <InputField label="NIP" hint="Kosongkan jika honorer/magang">
          <InputCtrl value={form.nip || ''} onChange={set('nip')} placeholder="cth: 198508212012062001" />
        </InputField>
        <InputField label="Tipe Pegawai" required>
          <SelectCtrl value={form.tipe} onChange={(e) => { setForm(f => ({ ...f, tipe: e.target.value, jabatan: e.target.value === 'Guru' ? JABATAN_GURU[0] : JABATAN_STAF[0] })); }} options={TIPE_OPTIONS} />
        </InputField>
        <InputField label="Jabatan" required>
          <SelectCtrl value={form.jabatan} onChange={set('jabatan')} options={jabatanList} />
          {errors.jabatan && <p className="text-xs text-red-500 mt-1">{errors.jabatan}</p>}
        </InputField>
        <InputField label="Status Kepegawaian" required>
          <SelectCtrl value={form.status_kepegawaian} onChange={set('status_kepegawaian')} options={STATUS_OPTIONS} />
        </InputField>
        <InputField label="Jenis Kelamin" required>
          <SelectCtrl value={form.jenis_kelamin} onChange={set('jenis_kelamin')} options={GENDER_OPTIONS} />
        </InputField>
        <InputField label="Email" hint="Email sekolah atau pribadi">
          <InputCtrl type="email" value={form.email || ''} onChange={set('email')} placeholder="nama@sekolah.sch.id" />
          {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
        </InputField>
        <InputField label="No. Telepon">
          <InputCtrl value={form.no_telp || ''} onChange={set('no_telp')} placeholder="cth: 081234567890" />
        </InputField>
        <InputField label="Tanggal Lahir">
          <InputCtrl type="date" value={form.tanggal_lahir || ''} onChange={set('tanggal_lahir')} />
        </InputField>
        <InputField label="Tanggal Masuk">
          <InputCtrl type="date" value={form.tanggal_masuk || ''} onChange={set('tanggal_masuk')} />
        </InputField>
        <div className="md:col-span-2">
          <InputField label="Alamat">
            <Textarea value={form.alamat || ''} onChange={set('alamat')} placeholder="Jl. Merdeka No. 1, RT 01/RW 01, Bandung" />
          </InputField>
        </div>
        <div className="md:col-span-2 flex items-center gap-3 bg-slate-50 rounded-lg px-4 py-3">
          <input type="checkbox" id="status_aktif" checked={form.status_aktif} onChange={set('status_aktif')} className="w-4 h-4 accent-blue-600 cursor-pointer" />
          <label htmlFor="status_aktif" className="text-sm font-medium text-slate-700 cursor-pointer">Pegawai Aktif (masih bertugas)</label>
        </div>
      </div>
      <div className="flex gap-3 mt-6 pt-4 border-t border-slate-100">
        <button onClick={handleSave} disabled={loading} className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-semibold py-2.5 rounded-lg transition-colors">
          {loading ? '⏳ Menyimpan...' : (initialData ? '💾 Simpan Perubahan' : '➕ Tambah Pegawai')}
        </button>
        <button onClick={onClose} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 text-sm font-semibold py-2.5 rounded-lg transition-colors">Batal</button>
      </div>
    </Modal>
  );
}

// ─── ADMIN GUARD BUTTON ───────────────────────────────────────────────────────
function AdminGuardBtn({ isAdmin, onRequestLogin, onClick, className, children }) {
  const handleClick = () => {
    if (!isAdmin) { onRequestLogin(); return; }
    onClick();
  };
  return (
    <button onClick={handleClick} className={className}>
      {children}
    </button>
  );
}

// ─── MAIN PAGE ────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [toast, setToast] = useState(null);

  // Auth state
  const [adminUser, setAdminUser] = useState(null); // null = not logged in
  const [authLoading, setAuthLoading] = useState(true);
  const [showLogin, setShowLogin] = useState(false);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const isAdmin = !!adminUser;

  // Filter state
  const [search, setSearch] = useState('');
  const [filterTipe, setFilterTipe] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterAktif, setFilterAktif] = useState('');
  const [sortField, setSortField] = useState('nama_lengkap');
  const [sortDir, setSortDir] = useState('asc');
  const [currentPage, setCurrentPage] = useState(1);
  const PAGE_SIZE = 10;

  // Modal state
  const [showForm, setShowForm] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [detailTarget, setDetailTarget] = useState(null);
  const [activeTab, setActiveTab] = useState('database');

  // ── Subscribe to Supabase Auth changes ──────────────────────────────────────
  useEffect(() => {
    // Check for existing session on mount
    const checkSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          setAdminUser(session.user);
        }
      } catch {
        // Supabase not configured, ignore
      } finally {
        setAuthLoading(false);
      }
    };
    checkSession();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setAdminUser(session?.user ?? null);
    });
    return () => subscription.unsubscribe();
  }, []);

  // ── Fetch data from Supabase ──────────────────────────────────────────────
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const { data: rows, error } = await supabase
        .from('teachers_staff')
        .select('*')
        .order('nama_lengkap', { ascending: true });
      if (error) throw error;
      setData(rows || []);
      setIsConnected(true);
    } catch {
      setData(DUMMY_DATA);
      setIsConnected(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  // ── Toast helper ──────────────────────────────────────────────────────────
  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  // ── Auth handlers ─────────────────────────────────────────────────────────
  const handleLoginSuccess = (user) => {
    setAdminUser(user);
    setShowLogin(false);
    showToast(`Selamat datang, Administrator! 👋`);
  };

  const handleLogout = async () => {
    try {
      if (isConnected && !adminUser?.isDemoAdmin) {
        await supabase.auth.signOut();
      }
      setAdminUser(null);
      setShowLogoutConfirm(false);
      showToast('Anda telah keluar dari mode administrator.', 'warning');
    } catch (err) {
      showToast(`Error: ${err.message}`, 'error');
    }
  };

  // ── CRUD handlers ─────────────────────────────────────────────────────────
  const handleSave = async (form) => {
    if (!isAdmin) { showToast('Anda harus login sebagai administrator untuk mengubah data.', 'error'); return; }
    if (!isConnected) {
      showToast('Demo mode: perubahan tidak disimpan ke database.', 'warning');
      setShowForm(false);
      return;
    }
    setSaving(true);
    try {
      const payload = { ...form };
      if (!payload.nip) payload.nip = null;
      if (!payload.tanggal_lahir) payload.tanggal_lahir = null;
      if (!payload.tanggal_masuk) payload.tanggal_masuk = null;

      if (editTarget) {
        const { error } = await supabase.from('teachers_staff').update(payload).eq('id', editTarget.id);
        if (error) throw error;
        showToast(`Data ${form.nama_lengkap} berhasil diperbarui ✓`);
      } else {
        const { error } = await supabase.from('teachers_staff').insert([payload]);
        if (error) throw error;
        showToast(`${form.nama_lengkap} berhasil ditambahkan ✓`);
      }
      await fetchData();
      setShowForm(false);
      setEditTarget(null);
    } catch (err) {
      showToast(`Error: ${err.message}`, 'error');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!isAdmin) { showToast('Anda harus login sebagai administrator untuk menghapus data.', 'error'); return; }
    if (!isConnected) { showToast('Demo mode: penghapusan tidak disimpan.', 'warning'); return; }
    try {
      const { error } = await supabase.from('teachers_staff').delete().eq('id', id);
      if (error) throw error;
      showToast('Data berhasil dihapus.');
      await fetchData();
    } catch (err) {
      showToast(`Error: ${err.message}`, 'error');
    }
  };

  const openEdit = (person) => {
    if (!isAdmin) { setShowLogin(true); return; }
    setEditTarget(person);
    setDetailTarget(null);
    setShowForm(true);
  };

  // ── Filter & sort logic ───────────────────────────────────────────────────
  const filtered = useMemo(() => {
    let d = [...data];
    if (search) {
      const q = search.toLowerCase();
      d = d.filter(r =>
        r.nama_lengkap?.toLowerCase().includes(q) ||
        r.nip?.toLowerCase().includes(q) ||
        r.jabatan?.toLowerCase().includes(q) ||
        r.email?.toLowerCase().includes(q) ||
        r.no_telp?.toLowerCase().includes(q)
      );
    }
    if (filterTipe) d = d.filter(r => r.tipe === filterTipe);
    if (filterStatus) d = d.filter(r => r.status_kepegawaian === filterStatus);
    if (filterAktif !== '') d = d.filter(r => String(r.status_aktif) === filterAktif);
    d.sort((a, b) => {
      const av = a[sortField] ?? '';
      const bv = b[sortField] ?? '';
      return sortDir === 'asc' ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
    });
    return d;
  }, [data, search, filterTipe, filterStatus, filterAktif, sortField, sortDir]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  useEffect(() => { setCurrentPage(1); }, [search, filterTipe, filterStatus, filterAktif]);

  // ── Stats ─────────────────────────────────────────────────────────────────
  const stats = useMemo(() => ({
    total: data.length,
    guru: data.filter(r => r.tipe === 'Guru').length,
    staf: data.filter(r => r.tipe === 'Staf Administrasi').length,
    aktif: data.filter(r => r.status_aktif).length,
    pns: data.filter(r => r.status_kepegawaian === 'PNS').length,
    pppk: data.filter(r => r.status_kepegawaian === 'PPPK').length,
    honor: data.filter(r => ['Honor Komite', 'Honor Daerah'].includes(r.status_kepegawaian)).length,
    laki: data.filter(r => r.jenis_kelamin === 'Laki-laki').length,
    perempuan: data.filter(r => r.jenis_kelamin === 'Perempuan').length,
  }), [data]);

  // ── CSV Export ────────────────────────────────────────────────────────────
  const exportCSV = () => {
    const headers = ['NIP', 'Nama Lengkap', 'Jenis Kelamin', 'Tipe', 'Jabatan', 'Status Kepegawaian', 'Email', 'No. Telepon', 'Alamat', 'Tanggal Lahir', 'Tanggal Masuk', 'Status Aktif'];
    const rows = filtered.map(r => [
      r.nip || '', r.nama_lengkap || '', r.jenis_kelamin || '', r.tipe || '',
      r.jabatan || '', r.status_kepegawaian || '', r.email || '', r.no_telp || '',
      `"${(r.alamat || '').replace(/"/g, '""')}"`, r.tanggal_lahir || '',
      r.tanggal_masuk || '', r.status_aktif ? 'Aktif' : 'Tidak Aktif',
    ]);
    const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url;
    a.download = `database-guru-staf-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click(); URL.revokeObjectURL(url);
    showToast(`${filtered.length} data berhasil diekspor sebagai CSV ✓`);
  };

  // ── Toggle sort ───────────────────────────────────────────────────────────
  const toggleSort = (field) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('asc'); }
  };
  const SortIcon = ({ field }) => {
    if (sortField !== field) return <span className="text-slate-300 ml-1">↕</span>;
    return <span className="text-blue-500 ml-1">{sortDir === 'asc' ? '↑' : '↓'}</span>;
  };

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50/30">
      {/* ── Toast ── */}
      {toast && (
        <div className={`fixed top-4 left-4 right-4 sm:left-auto sm:right-4 z-[70] px-4 sm:px-5 py-3 rounded-xl shadow-xl text-sm font-medium flex items-center gap-2 transition-all animate-fade-in
          ${toast.type === 'error' ? 'bg-red-600 text-white' : toast.type === 'warning' ? 'bg-amber-500 text-white' : 'bg-emerald-600 text-white'}`}>
          {toast.type === 'error' ? '❌' : toast.type === 'warning' ? '⚠️' : '✅'} <span className="flex-1 min-w-0">{toast.msg}</span>
        </div>
      )}

      {/* ── LOGIN MODAL ── */}
      <LoginModal
        isOpen={showLogin}
        onClose={() => setShowLogin(false)}
        onLoginSuccess={handleLoginSuccess}
        isConnected={isConnected}
      />

      {/* ── LOGOUT CONFIRM MODAL ── */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowLogoutConfirm(false)} />
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-sm p-6 text-center">
            <div className="text-5xl mb-3">👋</div>
            <h3 className="text-lg font-bold text-slate-800 mb-1">Keluar dari Administrator?</h3>
            <p className="text-sm text-slate-500 mb-6">Anda tidak akan bisa mengelola data setelah keluar.</p>
            <div className="flex gap-3">
              <button onClick={handleLogout} className="flex-1 bg-red-500 hover:bg-red-600 text-white text-sm font-semibold py-2.5 rounded-xl transition-colors">Ya, Keluar</button>
              <button onClick={() => setShowLogoutConfirm(false)} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold py-2.5 rounded-xl transition-colors">Batal</button>
            </div>
          </div>
        </div>
      )}

      {/* ── HEADER ── */}
      <header className="bg-white border-b border-slate-100 shadow-sm sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          {/* Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-9 h-9 bg-gradient-to-br from-blue-600 to-blue-800 rounded-xl flex items-center justify-center text-white text-lg shadow">🏫</div>
            <div className="hidden sm:block">
              <h1 className="text-base font-bold text-slate-800 leading-tight">Sistem Database Sekolah</h1>
              <p className="text-xs text-slate-400">Manajemen Guru & Staf Administrasi</p>
            </div>
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2 flex-wrap justify-end">
            {/* Connection badge */}
            <span className={`hidden lg:inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium border ${isConnected ? 'bg-green-50 text-green-700 border-green-200' : 'bg-amber-50 text-amber-700 border-amber-200'}`}>
              <span className={`w-1.5 h-1.5 rounded-full ${isConnected ? 'bg-green-500 animate-pulse' : 'bg-amber-400'}`} />
              {isConnected ? 'Supabase Aktif' : 'Demo Mode'}
            </span>

            {/* Auth section */}
            {authLoading ? (
              <div className="w-24 h-8 bg-slate-100 rounded-lg animate-pulse" />
            ) : isAdmin ? (
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-lg px-3 py-1.5">
                  <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {(adminUser?.email || 'A').charAt(0).toUpperCase()}
                  </div>
                  <div className="leading-tight">
                    <p className="text-xs font-semibold text-blue-800">Administrator</p>
                    <p className="text-[10px] text-blue-500 truncate max-w-[120px]">{adminUser?.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => { setEditTarget(null); setShowForm(true); }}
                  className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-3 py-2 rounded-lg flex items-center gap-1.5 transition-colors shadow-sm whitespace-nowrap"
                >
                  <span className="text-base leading-none">＋</span>
                  <span className="hidden sm:inline">Tambah Pegawai</span>
                </button>
                <button
                  onClick={() => setShowLogoutConfirm(true)}
                  title="Keluar dari Administrator"
                  className="w-9 h-9 rounded-lg bg-slate-100 hover:bg-red-50 hover:text-red-500 text-slate-500 flex items-center justify-center transition-colors border border-transparent hover:border-red-200"
                >
                  🚪
                </button>
              </div>
            ) : (
              <button
                onClick={() => setShowLogin(true)}
                className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 text-white text-sm font-semibold px-4 py-2 rounded-lg flex items-center gap-2 transition-all shadow-sm"
              >
                🔑 <span className="hidden sm:inline">Login Admin</span><span className="sm:hidden">Login</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ── SUPABASE NOT CONFIGURED BANNER ── */}
      {!isConnected && !loading && (
        <div className="bg-amber-50 border-b border-amber-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row sm:items-center gap-2 text-sm text-amber-800">
            <span className="font-semibold">⚠️ Mode Demo Aktif:</span>
            <span>Tambahkan <code className="bg-amber-100 px-1.5 py-0.5 rounded font-mono text-xs">NEXT_PUBLIC_SUPABASE_URL</code> & <code className="bg-amber-100 px-1.5 py-0.5 rounded font-mono text-xs">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> di Vercel untuk mengaktifkan database nyata.</span>
          </div>
        </div>
      )}

      {/* ── GUEST READ-ONLY BANNER ── */}
      {!isAdmin && !authLoading && (
        <div className="bg-slate-800 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400">👁</span>
              <span className="text-slate-300">Mode Tamu — hanya dapat melihat & mencari data.</span>
            </div>
            <button
              onClick={() => setShowLogin(true)}
              className="shrink-0 text-xs bg-white/10 hover:bg-white/20 border border-white/20 text-white px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1.5 font-medium"
            >
              🔑 Login untuk Edit
            </button>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* ── TAB NAV ── */}
        <div className="flex gap-1 bg-white rounded-xl border border-slate-100 p-1 w-full sm:w-fit mb-6 shadow-sm">
          {[['dashboard', '📊 Dashboard'], ['database', '🗂️ Database']].map(([id, label]) => (
            <button key={id} onClick={() => setActiveTab(id)}
              className={`flex-1 sm:flex-none px-4 sm:px-5 py-2 rounded-lg text-sm font-semibold transition-all text-center ${activeTab === id ? 'bg-blue-600 text-white shadow-sm' : 'text-slate-600 hover:bg-slate-50'}`}>
              {label}
            </button>
          ))}
        </div>

        {/* ══════════ DASHBOARD TAB ══════════ */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              <StatCard icon="👥" label="Total Pegawai" value={stats.total} color="blue" sub={`${stats.aktif} aktif`} />
              <StatCard icon="📚" label="Guru" value={stats.guru} color="teal" sub={`${((stats.guru / stats.total) * 100 || 0).toFixed(0)}% dari total`} />
              <StatCard icon="🗂️" label="Staf Administrasi" value={stats.staf} color="purple" sub={`${((stats.staf / stats.total) * 100 || 0).toFixed(0)}% dari total`} />
              <StatCard icon="✅" label="Aktif Bertugas" value={stats.aktif} color="green" sub={`${stats.total - stats.aktif} tidak aktif`} />
              <StatCard icon="🏛️" label="PNS" value={stats.pns} color="blue" />
              <StatCard icon="📄" label="PPPK" value={stats.pppk} color="teal" />
              <StatCard icon="📝" label="Honorer" value={stats.honor} color="orange" />
              <StatCard icon="👤" label="L / P" value={`${stats.laki} / ${stats.perempuan}`} color="purple" />
            </div>

            {/* Admin panel in dashboard */}
            {isAdmin && (
              <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 shadow-md text-white">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-xl shrink-0">🛡️</div>
                  <div className="min-w-0">
                    <p className="font-bold text-sm">Mode Administrator Aktif</p>
                    <p className="text-blue-200 text-xs mt-0.5 truncate">Login: {adminUser?.email}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setEditTarget(null); setShowForm(true); setActiveTab('database'); }}
                    className="flex-1 sm:flex-none bg-white/20 hover:bg-white/30 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors border border-white/20 text-center">
                    ➕ Tambah Pegawai
                  </button>
                  <button onClick={() => setShowLogoutConfirm(true)}
                    className="bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-4 py-2 rounded-lg transition-colors border border-white/20">
                    🚪 Keluar
                  </button>
                </div>
              </div>
            )}

            {/* Distribution Charts */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
                <h3 className="font-semibold text-slate-700 mb-4 text-sm">Distribusi Status Kepegawaian</h3>
                {['PNS', 'PPPK', 'Honor Komite', 'Honor Daerah', 'Magang'].map(s => {
                  const count = data.filter(r => r.status_kepegawaian === s).length;
                  const pct = stats.total ? (count / stats.total * 100).toFixed(1) : 0;
                  const colors = { PNS: 'bg-blue-500', PPPK: 'bg-teal-500', 'Honor Komite': 'bg-orange-400', 'Honor Daerah': 'bg-yellow-400', Magang: 'bg-purple-400' };
                  return (
                    <div key={s} className="mb-3">
                      <div className="flex justify-between text-xs text-slate-600 mb-1"><span>{s}</span><span className="font-medium">{count} ({pct}%)</span></div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className={`h-2 rounded-full ${colors[s]} transition-all`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
                <h3 className="font-semibold text-slate-700 mb-4 text-sm">Distribusi Jabatan Staf Administrasi</h3>
                {(() => {
                  const stafData = data.filter(r => r.tipe === 'Staf Administrasi');
                  const jabatanCounts = {};
                  stafData.forEach(r => { jabatanCounts[r.jabatan] = (jabatanCounts[r.jabatan] || 0) + 1; });
                  const sorted = Object.entries(jabatanCounts).sort((a, b) => b[1] - a[1]).slice(0, 6);
                  const max = sorted[0]?.[1] || 1;
                  return sorted.length ? sorted.map(([jab, count]) => (
                    <div key={jab} className="mb-3">
                      <div className="flex justify-between text-xs text-slate-600 mb-1"><span className="truncate">{jab}</span><span className="font-medium ml-2 shrink-0">{count}</span></div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-2 rounded-full bg-purple-500 transition-all" style={{ width: `${(count / max) * 100}%` }} />
                      </div>
                    </div>
                  )) : <p className="text-slate-400 text-sm">Belum ada data staf.</p>;
                })()}
              </div>
            </div>

            {/* Recently added */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-5">
              <h3 className="font-semibold text-slate-700 mb-4 text-sm">Pegawai Terbaru Ditambahkan</h3>
              <div className="space-y-2">
                {[...data].sort((a, b) => new Date(b.created_at) - new Date(a.created_at)).slice(0, 5).map(r => (
                  <div key={r.id} className="flex items-center gap-3 py-2 border-b border-slate-50 last:border-0 cursor-pointer hover:bg-slate-50 rounded-lg px-2 transition-colors" onClick={() => { setDetailTarget(r); setActiveTab('database'); }}>
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold text-white shrink-0 ${r.tipe === 'Guru' ? 'bg-blue-500' : 'bg-purple-500'}`}>{r.nama_lengkap.charAt(0)}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-slate-700 truncate">{r.nama_lengkap}</p>
                      <p className="text-xs text-slate-400">{r.jabatan}</p>
                    </div>
                    <Badge variant={r.tipe === 'Guru' ? 'guru' : 'staf'}>{r.tipe}</Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ══════════ DATABASE TAB ══════════ */}
        {activeTab === 'database' && (
          <div className="space-y-4">
            {/* Filter bar */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-4">
              {/* Search — selalu full width */}
              <div className="relative mb-3">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">🔍</span>
                <input type="text" value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari nama, NIP, jabatan, email..."
                  className="w-full pl-8 pr-4 py-2.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
              </div>
              {/* Filter dropdowns + Export */}
              <div className="grid grid-cols-2 sm:flex sm:flex-row gap-2 sm:gap-3">
                <SelectCtrl value={filterTipe} onChange={e => setFilterTipe(e.target.value)} options={TIPE_OPTIONS} placeholder="Semua Tipe" className="sm:w-44" />
                <SelectCtrl value={filterStatus} onChange={e => setFilterStatus(e.target.value)} options={STATUS_OPTIONS} placeholder="Semua Status" className="sm:w-44" />
                <SelectCtrl value={filterAktif} onChange={e => setFilterAktif(e.target.value)} options={[{ value: 'true', label: 'Aktif' }, { value: 'false', label: 'Tidak Aktif' }]} placeholder="Semua Kondisi" className="sm:w-40" />
                <button onClick={exportCSV} className="col-span-2 sm:col-auto bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2 rounded-lg flex items-center justify-center gap-1.5 transition-colors sm:shrink-0 whitespace-nowrap">
                  ⬇️ Export CSV
                </button>
              </div>
              {/* Info & sort row */}
              <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <p className="text-xs text-slate-400">
                  Tampil <span className="font-semibold text-slate-600">{filtered.length}</span> / <span className="font-semibold text-slate-600">{data.length}</span> pegawai
                  {(search || filterTipe || filterStatus || filterAktif) && (
                    <button onClick={() => { setSearch(''); setFilterTipe(''); setFilterStatus(''); setFilterAktif(''); }}
                      className="ml-2 text-blue-500 hover:underline">× Reset</button>
                  )}
                </p>
                <div className="flex items-center gap-2 text-xs text-slate-400 shrink-0">
                  <span>Urut:</span>
                  <SelectCtrl value={sortField} onChange={e => setSortField(e.target.value)} options={[{ value: 'nama_lengkap', label: 'Nama' }, { value: 'tipe', label: 'Tipe' }, { value: 'jabatan', label: 'Jabatan' }, { value: 'status_kepegawaian', label: 'Status' }, { value: 'tanggal_masuk', label: 'Tgl Masuk' }]} className="!w-28" />
                  <button onClick={() => setSortDir(d => d === 'asc' ? 'desc' : 'asc')} className="px-2 py-1 border rounded text-slate-500 hover:bg-slate-50 shrink-0">{sortDir === 'asc' ? '↑ A–Z' : '↓ Z–A'}</button>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
              {loading ? (
                <div className="py-20 text-center text-slate-400">
                  <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                  Memuat data...
                </div>
              ) : filtered.length === 0 ? (
                <div className="py-20 text-center text-slate-400">
                  <p className="text-4xl mb-3">🔍</p>
                  <p className="font-medium">Tidak ada pegawai yang sesuai filter</p>
                  <p className="text-sm mt-1">Coba ubah kata kunci atau reset filter</p>
                </div>
              ) : (
                <>
                  {/* ── Mobile: Card list (< sm) ── */}
                  <div className="sm:hidden divide-y divide-slate-100">
                    {paginated.map((r) => (
                      <div key={r.id} className="p-3.5 hover:bg-blue-50/30 transition-colors active:bg-blue-50/50">
                        <div className="flex items-start gap-3">
                          {/* Avatar */}
                          <div
                            className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white shrink-0 mt-0.5 cursor-pointer ${r.tipe === 'Guru' ? 'bg-gradient-to-br from-blue-400 to-blue-600' : 'bg-gradient-to-br from-purple-400 to-purple-600'}`}
                            onClick={() => setDetailTarget(r)}
                          >
                            {r.nama_lengkap.charAt(0)}
                          </div>
                          {/* Info */}
                          <div className="flex-1 min-w-0 cursor-pointer" onClick={() => setDetailTarget(r)}>
                            <p className="font-semibold text-slate-800 text-sm leading-snug">{r.nama_lengkap}</p>
                            <p className="text-xs text-slate-500 truncate mt-0.5">{r.jabatan}</p>
                            <div className="flex flex-wrap gap-1.5 mt-2">
                              <Badge variant={r.tipe === 'Guru' ? 'guru' : 'staf'}>{r.tipe}</Badge>
                              <Badge variant={r.status_kepegawaian === 'PNS' ? 'pns' : r.status_kepegawaian === 'PPPK' ? 'pppk' : r.status_kepegawaian === 'Magang' ? 'magang' : 'honor'}>{r.status_kepegawaian}</Badge>
                              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${r.status_aktif ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>
                                {r.status_aktif ? '✓ Aktif' : '✗ Nonaktif'}
                              </span>
                            </div>
                          </div>
                          {/* Actions */}
                          <div className="flex flex-col gap-1.5 shrink-0">
                            <button onClick={() => setDetailTarget(r)} title="Lihat Detail" className="w-8 h-8 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 flex items-center justify-center text-sm transition-colors">👁</button>
                            {isAdmin ? (
                              <>
                                <button onClick={() => openEdit(r)} title="Edit" className="w-8 h-8 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-600 flex items-center justify-center text-sm transition-colors">✏️</button>
                                <button onClick={() => { if (window.confirm(`Hapus data ${r.nama_lengkap}?`)) handleDelete(r.id); }} title="Hapus" className="w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 text-red-500 flex items-center justify-center text-sm transition-colors">🗑</button>
                              </>
                            ) : (
                              <button onClick={() => setShowLogin(true)} title="Login untuk mengedit" className="w-8 h-8 rounded-lg bg-slate-100 hover:bg-amber-50 text-slate-400 hover:text-amber-500 flex items-center justify-center text-sm transition-colors">🔒</button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* ── Desktop: Table (≥ sm) ── */}
                  <div className="hidden sm:block overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wide border-b border-slate-100">
                          <th className="text-left px-4 py-3 cursor-pointer hover:text-slate-700" onClick={() => toggleSort('nama_lengkap')}>
                            Nama Lengkap <SortIcon field="nama_lengkap" />
                          </th>
                          <th className="text-left px-4 py-3 cursor-pointer hover:text-slate-700" onClick={() => toggleSort('tipe')}>
                            Tipe <SortIcon field="tipe" />
                          </th>
                          <th className="text-left px-4 py-3 cursor-pointer hover:text-slate-700" onClick={() => toggleSort('jabatan')}>
                            Jabatan <SortIcon field="jabatan" />
                          </th>
                          <th className="text-left px-4 py-3 cursor-pointer hover:text-slate-700" onClick={() => toggleSort('status_kepegawaian')}>
                            Status <SortIcon field="status_kepegawaian" />
                          </th>
                          <th className="text-left px-4 py-3 hidden md:table-cell">Kontak</th>
                          <th className="text-left px-4 py-3">Aktif</th>
                          <th className="text-left px-4 py-3">Aksi</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {paginated.map((r) => (
                          <tr key={r.id} className="hover:bg-blue-50/40 transition-colors group">
                            <td className="px-4 py-3 cursor-pointer" onClick={() => setDetailTarget(r)}>
                              <div className="flex items-center gap-3">
                                <div className={`w-9 h-9 rounded-xl flex items-center justify-center text-sm font-bold text-white shrink-0 ${r.tipe === 'Guru' ? 'bg-gradient-to-br from-blue-400 to-blue-600' : 'bg-gradient-to-br from-purple-400 to-purple-600'}`}>
                                  {r.nama_lengkap.charAt(0)}
                                </div>
                                <div>
                                  <p className="font-semibold text-slate-800 group-hover:text-blue-700 transition-colors">{r.nama_lengkap}</p>
                                  <p className="text-xs text-slate-400">{r.nip || <span className="italic">Tanpa NUPTK</span>}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <Badge variant={r.tipe === 'Guru' ? 'guru' : 'staf'}>{r.tipe}</Badge>
                            </td>
                            <td className="px-4 py-3">
                              <p className="text-slate-700 max-w-[200px] truncate">{r.jabatan}</p>
                            </td>
                            <td className="px-4 py-3">
                              <Badge variant={r.status_kepegawaian === 'PNS' ? 'pns' : r.status_kepegawaian === 'PPPK' ? 'pppk' : r.status_kepegawaian === 'Magang' ? 'magang' : 'honor'}>
                                {r.status_kepegawaian}
                              </Badge>
                            </td>
                            <td className="px-4 py-3 hidden md:table-cell">
                              <p className="text-xs text-slate-500 truncate max-w-[160px]">{r.email || '—'}</p>
                              <p className="text-xs text-slate-400">{r.no_telp || ''}</p>
                            </td>
                            <td className="px-4 py-3">
                              <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${r.status_aktif ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-600'}`}>
                                {r.status_aktif ? '✓ Ya' : '✗ Tidak'}
                              </span>
                            </td>
                            <td className="px-4 py-3">
                              <div className="flex gap-1.5">
                                <button onClick={() => setDetailTarget(r)} title="Lihat Detail" className="w-7 h-7 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 flex items-center justify-center text-sm transition-colors">👁</button>
                                {isAdmin ? (
                                  <>
                                    <button onClick={() => openEdit(r)} title="Edit" className="w-7 h-7 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-600 flex items-center justify-center text-sm transition-colors">✏️</button>
                                    <button onClick={() => { if (window.confirm(`Hapus data ${r.nama_lengkap}?`)) handleDelete(r.id); }} title="Hapus" className="w-7 h-7 rounded-lg bg-red-50 hover:bg-red-100 text-red-500 flex items-center justify-center text-sm transition-colors">🗑</button>
                                  </>
                                ) : (
                                  <button onClick={() => setShowLogin(true)} title="Login untuk mengedit" className="w-7 h-7 rounded-lg bg-slate-100 hover:bg-amber-50 text-slate-400 hover:text-amber-500 flex items-center justify-center text-sm transition-colors">🔒</button>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="px-3 sm:px-4 py-3 border-t border-slate-100 flex items-center justify-between text-sm gap-2">
                  <p className="text-slate-400 text-xs shrink-0">Hal. {currentPage}/{totalPages}</p>
                  <div className="flex gap-1">
                    <button onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 disabled:opacity-40 hover:bg-slate-50 text-slate-600 text-xs font-medium transition-colors">←</button>
                    {Array.from({ length: Math.min(3, totalPages) }, (_, i) => {
                      const page = Math.max(1, Math.min(totalPages - 2, currentPage - 1)) + i;
                      return (
                        <button key={page} onClick={() => setCurrentPage(page)}
                          className={`w-8 h-8 rounded-lg text-xs font-medium transition-colors ${currentPage === page ? 'bg-blue-600 text-white' : 'border border-slate-200 hover:bg-slate-50 text-slate-600'}`}>
                          {page}
                        </button>
                      );
                    })}
                    <button onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-200 disabled:opacity-40 hover:bg-slate-50 text-slate-600 text-xs font-medium transition-colors">→</button>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Modals */}
      {isAdmin && (
        <FormModal isOpen={showForm} onClose={() => { setShowForm(false); setEditTarget(null); }} onSave={handleSave} initialData={editTarget} loading={saving} />
      )}
      <DetailModal person={detailTarget} onClose={() => setDetailTarget(null)} onEdit={openEdit} onDelete={handleDelete} isAdmin={isAdmin} />
    </div>
  );
}
