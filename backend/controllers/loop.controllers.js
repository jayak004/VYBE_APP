// import Loop from "../models/loop.model.js"
// import User from "../models/user.model.js"
// import uploadOnCloudinary from "../config/cloudinary.js" 




// export const uploadLoop = async (req, res) => {
//   try {
//     const { caption } = req.body;

//     // Agar file nahi mili
//     if (!req.file) {
//       return res.status(400).json({ message: "Media file is required" });
//     }

//     // Cloudinary par upload
//     const uploaded = await uploadOnCloudinary(req.file.path || req.file.buffer);
//     if (!uploaded || !uploaded.secure_url) {
//       return res.status(400).json({ message: "Media upload failed" });
//     }

//     const loop = await Loop.create({
//       caption,
//       media: uploaded.secure_url, // sirf URL save kar rahe
//       author: req.userId,
//     });

//     const user = await User.findById(req.userId);
//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     user.loop.push(loop._id);
//     await user.save();

//     const populatedLoop = await Loop.findById(loop._id)
//       .populate("author", "name username profileImage");

//     return res.status(201).json(populatedLoop);
//   } catch (error) {
//     console.error("uploadLoop error:", error);
//     return res.status(500).json({ message: `uploadLoop error: ${error.message}` });
//   }
// };




// export const like = async(req,res)=>{
//     try {
//         const loopId =req.params.postId
//         const loop = await Loop.findById(loopId)
//         if(!loop){
//             return res.status(400).json({message:"loop not found"})
//         }
    

//         const alreadyLiked = loop.likes.some(id=>id.toString()
//     ==req.userId.toString())

//     if(alreadyLiked){
//     loop.likes = loop.likes.filter(id=>id.toString()
//       !=req.userId.toString())
//     } else{
//             loop.likes.push(req.userId)
//         }

//         await loop.save()
//          loop.populate("author","name userName profileImage")
//          return res.status(200).json(post)

//     } catch ({error}) {
//          return res.status(500).json({message:`like loop error ${error}`})
//     }
// }

// export const comment = async(req,res)=>{
//     try {
//         const{message} =req.body
//         const loopId =req.params.loopId
//         const loop=await Loop.findById(loopId)
//         if(!loopId){
//             return res.status(400).json({message:"loop not found"})
//         }
//         loop.comments.push({
//             author:req.userId,
//             message
//         })
//         await loop.save()
//         loop.populate("author","name userName profileImage"),
//          loop.populate("comments.author")
//          return res.status(200).json(loop)
//     } catch (error) {
//         return res.status(500).json({message:`comment loop error ${error}`})
//     }
// }

// export const getAllLoops = async(req,res)=>{
//     try {
//          const loops = await Loop.find({}).
//          populate("author","name userName profileImage")
//          .populate("comments.author")
//          return res.status(200).json(loops)
//     } catch (error) {
//         return res.status(500).json({message:`getallloop error ${error}`})
//     }
// }

import Loop from "../models/loop.model.js";
import User from "../models/user.model.js";
import uploadOnCloudinary from "../config/cloudinary.js";

// ✅ Upload Loop
export const uploadLoop = async (req, res) => {
  try {
    const { caption } = req.body;

    // Agar file nahi mili
    if (!req.file) {
      return res.status(400).json({ message: "Media file is required" });
    }

    // Cloudinary par upload
    const uploaded = await uploadOnCloudinary(req.file.path || req.file.buffer);
    if (!uploaded || !uploaded.secure_url) {
      return res.status(400).json({ message: "Media upload failed" });
    }

    // Loop create karo
    const loop = await Loop.create({
      caption,
      media: uploaded.secure_url, // sirf URL save
      author: req.userId,
    });

    // User ke loop array me push karo
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    user.loop.push(loop._id); // schema ka naam 'loop' hai
    await user.save();

    const populatedLoop = await Loop.findById(loop._id)
      .populate("author", "name userName profileImage");

    return res.status(201).json(populatedLoop);
  } catch (error) {
    console.error("uploadLoop error:", error);
    return res.status(500).json({ message: `uploadLoop error: ${error.message}` });
  }
};

// ✅ Like Loop
export const like = async (req, res) => {
  try {
    const loopId = req.params.loopId; // postId ki jagah loopId
    const loop = await Loop.findById(loopId);
    if (!loop) {
      return res.status(404).json({ message: "Loop not found" });
    }

    const alreadyLiked = loop.likes.some(
      (id) => id.toString() === req.userId.toString()
    );

    if (alreadyLiked) {
      loop.likes = loop.likes.filter(
        (id) => id.toString() !== req.userId.toString()
      );
    } else {
      loop.likes.push(req.userId);
    }

    await loop.save();

    const populatedLoop = await Loop.findById(loopId)
      .populate("author", "name userName profileImage");

    return res.status(200).json(populatedLoop);
  } catch (error) {
    return res.status(500).json({ message: `like loop error ${error.message}` });
  }
};

// ✅ Comment on Loop
export const comment = async (req, res) => {
  try {
    const { message } = req.body;
    const loopId = req.params.loopId;

    const loop = await Loop.findById(loopId);
    if (!loop) {
      return res.status(404).json({ message: "Loop not found" });
    }

    loop.comments.push({
      author: req.userId,
      message,
    });

    await loop.save();

    const populatedLoop = await Loop.findById(loopId)
      .populate("author", "name userName profileImage")
      .populate("comments.author", "name userName profileImage");

    return res.status(200).json(populatedLoop);
  } catch (error) {
    return res.status(500).json({ message: `comment loop error ${error.message}` });
  }
};

// ✅ Get All Loops
export const getAllLoops = async (req, res) => {
  try {
    const loops = await Loop.find({})
      .populate("author", "name userName profileImage")
      .populate("comments.author", "name userName profileImage");

    return res.status(200).json(loops);
  } catch (error) {
    return res.status(500).json({ message: `getAllLoops error ${error.message}` });
  }
};
