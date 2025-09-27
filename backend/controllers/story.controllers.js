import User from "../models/user.model.js"
import Story from "../models/story.model.js"
// import { uploadOnCloudinary } from "../utils/cloudinary.js";
import uploadOnCloudinary from "../config/cloudinary.js" 




// export const uploadStory = async (req, res) => {
//     try {
//         const user = await User.findById(req.userId)
//         if (user.story) {
//             await Story.findByIdAndDelete(user.story)
//             user.story = null
//         }

//         const { mediaType } = req.body
//         console.log("🟡 req.body:", req.body);
//         let media;
//         if (req.file) {
//             console.log("🟡 req.file:", req.file);
//             media = await uploadOnCloudinary (req.file.path)
//             // if (!media || !media.url) {
//             //     console.error("❌ Cloudinary upload failed");
//             //     return res.status(500).json({ message: "Cloudinary upload failed" });
//         } else {

//             return res.status(400).json({ message: "media is required" })
//         }
//         const story = await Story.create({
//             author: req.userId, mediaType, media
//         })
//         user.story = story._id
//         await user.save()
//         const populatedStory = await Story.findById(story._id).
//             populate("author", "name userName profileImage")
//             .populate("viewers", "name userName profileImage")
//         return res.status(200).json(populatedStory)

//     } catch (error) {
//          console.error("❌ Story Upload Error:", error);
//         return res.status(500).json({ message: "story upload error" })
//     }

// }

// export const uploadStory = async (req, res) => {
//   try {
//     const user = await User.findById(req.userId);

//     if (user.story) {
//       await Story.findByIdAndDelete(user.story);
//       user.story = null;
//     }

//     const { mediaType } = req.body;
//     console.log("🟡 req.body:", req.body);

//     let media;
//     if (req.file) {
//       console.log("🟡 req.file:", req.file);
//       const cloudinaryResult = await uploadOnCloudinary(req.file.path);

//       if (!cloudinaryResult || !cloudinaryResult.url) {
//         console.error("❌ Cloudinary upload failed");
//         return res.status(500).json({ message: "Cloudinary upload failed" });
//       }

//       media = cloudinaryResult.url;  // ✅ this is the actual media URL
//     } else {
//       return res.status(400).json({ message: "Media is required" });
//     }

//     const story = await Story.create({
//       author: req.userId,
//       mediaType,
//       media,   // ✅ now it's a string (Cloudinary URL)
//     });

//     user.story = story._id;
//     await user.save();

//     const populatedStory = await Story.findById(story._id)
//       .populate("author", "name userName profileImage")
//       .populate("viewers", "name userName profileImage");

//     return res.status(200).json(populatedStory);

//   } catch (error) {
//     console.error("❌ Story Upload Error:", error);
//     return res.status(500).json({ message: "Story upload error" });
//   }
// };


// export const uploadStory = async (req, res) => {
//   try {
//     const user = await User.findById(req.userId);

//     // Delete existing story if any
//     if (user.story) {
//       await Story.findByIdAndDelete(user.story);
//       user.story = null;
//     }

//     const { mediaType } = req.body;

//     // Upload media to Cloudinary
//     if (!req.file) {
//       return res.status(400).json({ message: "Media is required" });
//     }

//     const uploaded = await uploadOnCloudinary(req.file.path);
//     if (!uploaded || !uploaded.url) {
//       return res.status(500).json({ message: "Cloudinary upload failed" });
//     }

//     // Create story
//     const story = await Story.create({
//       author: req.userId,
//       mediaType,
//       media: uploaded.url,
//     });

//     user.story = story._id;
//     await user.save();

//     // Populate author & viewers
//     const populatedStory = await Story.findById(story._id)
//       .populate("author", "name userName profileImage")
//       .populate("viewers", "name userName profileImage");

//     return res.status(201).json(populatedStory);

//   } catch (error) {
//     console.error("❌ Story Upload Error:", error);
//     return res.status(500).json({ message: "Story upload error" });
//   }
// };

export const uploadStory = async (req, res) => {
  try {
    // console.log("=== 📥 Incoming Story Upload Request ===");
    // console.log("User ID from isAuth:", req.userId);
    // console.log("Request Body:", req.body);
    // console.log("Uploaded File Info:", req.file);

    // Auth check
    if (!req.userId) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Delete old story if exists
    if (user.story) {
      await Story.findByIdAndDelete(user.story);
      user.story = null;
    }

    const { mediaType } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Media is required" });
    }

    // Upload to Cloudinary
    
    const uploaded = await uploadOnCloudinary(req.file.path);
    

    if (!uploaded || !uploaded.secure_url) {
      return res.status(500).json({ message: "Cloudinary upload failed" });
    }

    // Create new story
    const story = await Story.create({
      author: req.userId,
      mediaType,
      media: uploaded.secure_url, // ✅ secure_url use करना
    });

    user.story = story._id;
    await user.save();

    const populatedStory = await Story.findById(story._id)
      .populate("author", "name userName profileImage")
      .populate("viewers", "name userName profileImage");

   
    return res.status(201).json(populatedStory);

  } catch (error) {
    console.error("❌ Story Upload Error:", error);
    return res.status(500).json({ message: error.message || "Story upload error" });
  }
};





export const viewStory = async (req, res) => {
    try {
        const storyId = req.params.storyId
        const story = await Story.findById(story)
        if (!story) {
            return res.status(400).json({ message: "stroy not found" })
        }

        const viewersIds = story.viewers.map(id => id.toString())
        if (!viewersIds.includes(req.userId.toString())) {
            story.viewers.push(req.userId)
            await story.save()
        }

        const populatedStory = await Story.findById(story._id).
            populate("author", "name userName profileImage")
            .populate("viewers", "name userName profileImage")
        return res.status(200).json(populatedStory)


    } catch (error) {
        return res.status(500).json({ message: "story view upload error" })
    }
}


export const getStoryByUserName =async(req,res)=>{
    try {
        const userName =req.params.userName
        const user= await User.findOne({userName})
         if (!user) {
            return res.status(400).json({ message: "user not found" })
        }

         const story =await Story.find({
            author:user._id
         }).populate("viewers author")
         return res.status(200).json(story)
    } catch (error) {
        return res.status(500).json({ message: "story can not get by username error" })
    }
}