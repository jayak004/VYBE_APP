// import nodemailer from "nodemailer";
// import dotenv from "dotenv"
// dotenv.config()



// const transporter = nodemailer.createTransport({
//   service:"gmail",
//   port: 465,
//   secure: true, // true for 465, false for other ports
//   auth: {
//     user: process.env.EMAIL,
//     pass: process.env.EMAIL_PASS,
//   },
// });

// const sendMail = async (to,otp)=>{
//   await transporter.sendMail({
//     from:`${process.env.EMAIL}`,
//     to,
//     subject:"Reset Your Password",
//     html:`<p> Your OTP for password reset is <b>${otp}</b>.
//     It expires in 5 minutes.</p>`
//   })
// }

// export default sendMail;


import nodemailer from "nodemailer";
import dotenv from "dotenv";
dotenv.config();

const transporter = nodemailer.createTransport({
  service: "gmail",    // ✅ Use host, not service
  port:587,                  // ✅ Secure port
  secure:false,               // ✅ Secure must be true for port 465
  auth: {
    user: process.env.EMAIL,
    pass: process.env.EMAIL_PASS, // ✅ Must be app password
  },
});

const sendMail = async (to, otp) => {
  try {
    await transporter.sendMail({
      from:`${process.env.EMAIL}`,
      to,
      subject: "Reset Your Password",
      html: `<p>Your OTP is <b>${otp}</b>. It expires in 5 minutes.</p>`,
    });
    console.log("✅ Mail sent to:", to);
  } catch (err) {
    console.error("❌ Mail send error:", err);
    throw err; // Re-throw to be caught in controller
  }
};

export default sendMail;
