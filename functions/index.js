/**
 * Import function triggers from their respective submodules:
 *
 * const {onCall} = require("firebase-functions/v2/https");
 * const {onDocumentWritten} = require("firebase-functions/v2/firestore");
 *
 * See a full list of supported triggers at https://firebase.google.com/docs/functions
 */

// const {onRequest} = require("firebase-functions/v2/https");
// const logger = require("firebase-functions/logger");

// Create and deploy your first functions
// https://firebase.google.com/docs/functions/get-started

// exports.helloWorld = onRequest((request, response) => {
//   logger.info("Hello logs!", {structuredData: true});
//   response.send("Hello from Firebase!");
// });


const functions = require('firebase-functions');
const admin = require('firebase-admin');
const nodemailer = require('nodemailer');
admin.initializeApp();

// ตั้งค่า email transporter (ใช้ Gmail เป็นตัวอย่าง)
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'your-email@gmail.com',
    pass: 'your-app-password' // ใช้ App Password ไม่ใช่รหัสผ่านปกติ
  }
});

exports.sendVerificationToNewEmail = functions.https.onRequest(async (req, res) => {
  // อนุญาตเฉพาะ POST requests
  if (req.method !== 'POST') {
    return res.status(403).send('Forbidden');
  }

  try {
    const { newEmail, currentUserId } = req.body;

    // 1. สร้าง temporary user
    const tempUser = await admin.auth().createUser({
      email: newEmail,
      emailVerified: false,
      disabled: true
    });

    // 2. สร้าง verification link
    const verificationLink = await admin.auth().generateEmailVerificationLink(newEmail);
    
    // 3. บันทึกข้อมูลใน Firestore
    await admin.firestore().collection('pendingEmailChanges').doc(currentUserId).set({
      newEmail,
      tempUserId: tempUser.uid,
      createdAt: admin.firestore.FieldValue.serverTimestamp()
    });

    // 4. ส่งอีเมลยืนยัน
    const mailOptions = {
      from: '"Your App Name" <your-email@gmail.com>',
      to: newEmail,
      subject: 'Verify Your New Email',
      html: `Please click <a href="${verificationLink}">here</a> to verify your new email address.`
    };

    await transporter.sendMail(mailOptions);

    return res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error:', error);
    return res.status(500).json({ error: error.message });
  }
});