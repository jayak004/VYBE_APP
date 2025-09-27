// import { v2 as cloudinary } from 'cloudinary'
// import fs from "fs";

// const uploadOnCloudinary  = async (file)=>{
//     try {
//          cloudinary.config({ 
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
//   api_key: process.env.CLOUDINARY_API_KEY, 
//   api_secret: process.env.CLOUDINARY_API_SECRET
// });

//  const result = await cloudinary.uploader
// .upload(file,{
//   resource_type:"auto"    

// })
// fs.unlinkSync(file)

// // return result.secure_url
// return {
//       url: result.secure_url  // ✅ required
//     };
//     } catch (error) {
//         fs.unlinkSync(file)
//         console.log(error)
//     }
        
// }

// export default uploadOnCloudinary


// utils/cloudinary.js
// import { v2 as cloudinary } from 'cloudinary';
// import fs from 'fs';

// cloudinary.config({ 
//   cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
//   api_key: process.env.CLOUDINARY_API_KEY, 
//   api_secret: process.env.CLOUDINARY_API_SECRET
// });

// const uploadOnCloudinary = async (filePath) => {
//   try {
//     const result = await cloudinary.uploader.upload(filePath, {
//       resource_type: "auto",
//     });

//     // Delete the file after upload
//     if (fs.existsSync(filePath)) {
//       fs.unlinkSync(filePath);
//     }

//     return result.secure_url; // 👈 return the actual string URL directly
//   } catch (error) {
//     console.error("❌ Cloudinary upload error:", error.message);

//     // Safe delete if file exists
//     if (fs.existsSync(filePath)) {
//       fs.unlinkSync(filePath);
//     }

//     return null; // ❗ So the caller knows upload failed
//   }
// };

// export default uploadOnCloudinary;

import { v2 as cloudinary } from "cloudinary";
import fs from "fs";

// Cloudinary config
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

export const uploadOnCloudinary = async (filePath) => {
  try {
    if (!filePath) return null;

    const result = await cloudinary.uploader.upload(filePath, {
      resource_type: "auto",
    });

    // Local file delete after upload
    fs.unlinkSync(filePath);

    // ✅ पूरा Cloudinary response return करना
    return result;
  } catch (err) {
    console.error("❌ Cloudinary Upload Error:", err);
    return null;
  }
};
export default uploadOnCloudinary;