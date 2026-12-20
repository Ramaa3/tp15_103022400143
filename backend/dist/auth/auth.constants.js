"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.JWT_SECRET = void 0;
const jwtSecret = process.env.JWT_SECRET;
if (!jwtSecret && process.env.NODE_ENV === 'production') {
    throw new Error('JWT_SECRET wajib diatur pada environment production.');
}
exports.JWT_SECRET = jwtSecret ?? 'dev-secret-ganti-di-produksi';
//# sourceMappingURL=auth.constants.js.map