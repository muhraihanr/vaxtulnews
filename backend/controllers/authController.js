const { User } = require('../models');

exports.register = async (req, res) => {
    const { username, password, role } = req.body;
    try {
        // Cek username sudah ada atau belum
        const exist = await User.findOne({ where: { username } });
        if (exist) {
            return res.status(400).json({ message: 'Username sudah terdaftar' });
        }
        // Simpan user baru
        await User.create({ username, password, role });
        res.status(201).json({ message: 'User berhasil didaftarkan' });
    } catch (err) {
        res.status(500).json({ message: 'Terjadi kesalahan', error: err.message });
    }
};

exports.login = async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findOne({ where: { username } });
        if (!user) {
            return res.status(400).json({ message: 'Username tidak ditemukan' });
        }
        if (user.password !== password) {
            return res.status(400).json({ message: 'Password salah' });
        }
        // Kirim token sederhana (misal: username + waktu, atau string random)
        const token = `${user.username}-${Date.now()}`;
        // Setelah user ditemukan dan login sukses
        res.status(200).json({
            message: 'Login berhasil',
            token,
            role: user.role,
            userId: user.id,         // <-- tambahkan ini
            username: user.username, // (opsional, jika ingin)
        });
    } catch (err) {
        res.status(500).json({ message: 'Terjadi kesalahan', error: err.message });
    }
};