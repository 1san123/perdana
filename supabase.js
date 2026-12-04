// Koneksi ke Supabase. Key "publishable" aman dipakai di frontend.
const SUPABASE_URL = "https://nnpnvashtvxisqksdrlo.supabase.co";
const SUPABASE_KEY = "sb_publishable_xsRk7YtV7X5REfUaeeLCZg_51M0LQKt";

const sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// Ubah pesan error Supabase (bahasa Inggris) jadi bahasa Indonesia
function terjemahError(pesan) {
  const m = (pesan || "").toLowerCase();
  if (m.includes("invalid login")) return "Email atau password salah.";
  if (m.includes("already registered")) return "Email ini sudah terdaftar. Silakan login.";
  if (m.includes("email not confirmed")) return "Email belum dikonfirmasi. Cek inbox kamu atau matikan Confirm email di Supabase.";
  if (m.includes("at least 6")) return "Password minimal 6 karakter.";
  if (m.includes("rate limit")) return "Terlalu banyak percobaan. Tunggu beberapa menit lalu coba lagi.";
  if (m.includes("invalid api key")) return "API key salah. Periksa isi supabase.js.";
  return pesan;
}