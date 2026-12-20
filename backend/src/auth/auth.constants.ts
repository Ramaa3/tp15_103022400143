const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret && process.env.NODE_ENV === 'production') {
  throw new Error('JWT_SECRET wajib diatur pada environment production.');
}

// Fallback ini hanya untuk development lokal. Gunakan secret acak di dashboard hosting.
export const JWT_SECRET = jwtSecret ?? 'dev-secret-ganti-di-produksi';
