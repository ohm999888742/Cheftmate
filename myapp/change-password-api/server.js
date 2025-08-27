// server.js
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// ตัวอย่างข้อมูลผู้ใช้ (แทนที่ด้วยฐานข้อมูลจริงในอนาคต)
let users = [
  {
    id: 1,
    email: 'Suppanut.cho@spumail.net',
    password: bcrypt.hashSync('oldpassword', 8), // เข้ารหัสรหัสผ่านเริ่มต้น
  },
];

// API สำหรับเปลี่ยนรหัสผ่าน
app.post('/change-password', async (req, res) => {
  const { email, currentPassword, newPassword } = req.body;

  // ค้นหาผู้ใช้
  const user = users.find((u) => u.email === email);
  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  // ตรวจสอบรหัสผ่านปัจจุบัน
  const isPasswordValid = await bcrypt.compare(currentPassword, user.password);
  if (!isPasswordValid) {
    return res.status(400).json({ message: 'Current password is incorrect' });
  }

  // เข้ารหัสรหัสผ่านใหม่
  const hashedNewPassword = await bcrypt.hash(newPassword, 8);

  // อัปเดตรหัสผ่านใหม่
  user.password = hashedNewPassword;

  // ส่งข้อความสำเร็จกลับ
  res.status(200).json({ message: 'Password updated successfully' });
});

// เริ่มต้นเซิร์ฟเวอร์
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});