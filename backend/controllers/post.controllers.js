import uploadOnCloudinary from "../config/cloudinary.js";
import Post from "../models/post.model.js"
import User from "../models/user.model.js";


// export const uploadPost = async(req,res)=>{
//     try {
//         const{caption,mediaType} = req.body
//         let media;
//         if(req.file){
//             media=await uploadOnCloudinary(req.file.path) 

//         }else{
//             return res.status(400).json({message:"media is required"}) 
//         }
//         const post = await Post.create({
//             caption,media,mediaType,author:req.userId
//         })
//         const user =await User.findById(req.userId)
//         user.posts.push(post._id)
//         await user.save()
//         const populatedPost=await Post.findById(post._id).
//         populate("author","name username profileImage")
//         return res.status(201).json(populatedPost)
//     } catch (error) {
//         return res.status(500).json({message:`uploadPost error ${error}`})
//     }
// }

// export const uploadPost = async (req, res) => {
//   try {
//     const { caption, mediaType } = req.body;

//     if (!req.file) {
//       return res.status(400).json({ message: "Media is required" });
//     }

//     const mediaUrl = await uploadOnCloudinary(req.file.path);

//     if (!mediaUrl) {
//       return res.status(500).json({ message: "Failed to upload media" });
//     }

//     const post = await Post.create({
//       caption,
//       media: mediaUrl,
//       mediaType,
//       author: req.userId
//     });

//     const user = await User.findById(req.userId);
//     user.posts.push(post._id);
//     await user.save();

//     const populatedPost = await Post.findById(post._id)
//       .populate("author", "name username profileImage");

//     return res.status(201).json(populatedPost);
//   } catch (error) {
//     return res.status(500).json({ message: `uploadPost error ${error}` });
//   }
// };

// export const uploadPost = async (req, res) => {
//   try {
//     const { caption, mediaType } = req.body;

//     if (!req.file) {
//       return res.status(400).json({ message: "Media is required" });
//     }

//     // ✅ Cloudinary से पूरा object मिलेगा
//     const uploaded = await uploadOnCloudinary(req.file.path);

//     if (!uploaded || !uploaded.secure_url) {
//       return res.status(500).json({ message: "Failed to upload media" });
//     }

//     // ✅ अब सिर्फ secure_url save करना
//     const post = await Post.create({
//       caption,
//       media: uploaded.secure_url,
//       mediaType,
//       author: req.userId
//     });

//     const user = await User.findById(req.userId);
//     user.posts.push(post._id);
//     await user.save();

//     const populatedPost = await Post.findById(post._id)
//       .populate("author", "name username profileImage");

//     return res.status(201).json(populatedPost);
//   } catch (error) {
//     console.error("❌ uploadPost error:", error);
//     return res.status(500).json({ message: `uploadPost error ${error.message}` });
//   }
// };

export const uploadPost = async (req, res) => {
  try {
    const { caption, mediaType } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Media file is required" });
    }

    // Upload to Cloudinary
    const uploadResult = await uploadOnCloudinary(req.file.path);

    if (!uploadResult || !uploadResult.url) {
      return res.status(500).json({ message: "Failed to upload media to Cloudinary" });
    }

    const post = await Post.create({
      caption,
      media: uploadResult.url,
      mediaType,
      author: req.userId
    });

    // Save post reference in user
    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    user.posts.push(post._id);
    await user.save();

    // Populate author details in post
    const populatedPost = await Post.findById(post._id)
      .populate("author", "name username profileImage");

    return res.status(201).json(populatedPost);
  } catch (error) {
    console.error("uploadPost error:", error);
    return res.status(500).json({ message: `uploadPost error: ${error.message}` });
  }
};

export const getAllPosts = async(req,res)=>{
    try {
         const posts = await Post.find({author:req.userId}).
         populate("author","name userName profileImage")
         .populate("comments.author","name userName profileImage")
         .sort({createdAt:-1})
         return res.status(200).json(posts)
    } catch (error) {
        return res.status(500).json({message:`getallpost error ${error}`})
    }
}

export const like = async(req,res)=>{
    try {
        const postId =req.params.postId
        const post = await Post.findById(postId)
        if(!post){
            return res.status(400).json({message:"post not found"})
        }
    

        const alreadyLiked = post.likes.some(id=>id.toString()
    ==req.userId.toString())

    if(alreadyLiked){
    post.likes = post.likes.filter(id=>id.toString()
      !=req.userId.toString())
    } else{
            post.likes.push(req.userId)
        }

        await post.save()
         await post.populate("author","name userName profileImage")
         return res.status(200).json(post)

    } catch ({error}) {
         return res.status(500).json({message:`likePost error ${error}`})
    }
}

export const comment = async(req,res)=>{
    try {
        const{message} =req.body
        const postId =req.params.postId
        const post =await Post.findById(postId)
        if(!postId){
            return res.status(400).json({message:"post not found"})
        }
        post.comments.push({
            author:req.userId,
            message
        })
        await post.save()
         await post.populate("author","name userName profileImage"),
        await post.populate("comments.author")
         return res.status(200).json(post)
    } catch (error) {
        return res.status(500).json({message:`commentPost error ${error}`})
    }
}

// export const saved =async(req,res)=>{
//      try {
//         const postId =req.params.postId
//         const post = await Post.findById(postId)
//         const user= await User.findById(req.userId)
//         if(!post){
//             return res.status(400).json({message:"post not found"})
//         }
    

//         const alreadySaved = user.saved.some(id=>id.toString()
//     ==postId.toString())

//     if(alreadySaved){
//     user.saved = user.saved.filter(id=>id.toString()
//       !=postId.toString())
//     } else{
//             user.saved.push(postId)
//         }

//         await user.save()
//          post.populate("saved")
//          return res.status(200).json(user)

//     } catch ({error}) {
//          return res.status(500).json({message:`savedPost error ${error}`})
//     }
// }

// export const saved = async (req, res) => {
//   try {
//     const postId = req.params.postId;

//     const post = await Post.findById(postId);
//     if (!post) {
//       return res.status(404).json({ message: "Post not found" });
//     }

//     // find the logged-in user
//     const user = await User.findById(req.userId).populate("saved");
//     if (!user) {
//       return res.status(404).json({ message: "User not found" });
//     }

//     // check if already saved
//     const alreadySaved = user.saved.some(
//       (id) => id.toString() === postId.toString()
//     );

//     if (alreadySaved) {
//       // remove from saved
//       user.saved = user.saved.filter(
//         (id) => id.toString() !== postId.toString()
//       );
//     } else {
//       // add to saved
//       user.saved.push(postId);
//     }

//     await user.save();
//     await user.populate("saved"); // ✅ repopulate after save

//     return res.status(200).json(user);
//   } catch (error) {
//     console.error("savedPost error:", error); // ✅ see real error in backend console
//     return res.status(500).json({ message: `savedPost error: ${error.message}` });
//   }
// };

export const saved = async (req, res) => {
  try {
    const { postId } = req.params;

    const post = await Post.findById(postId);
    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const user = await User.findById(req.userId);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const alreadySaved = user.saved.some(
      (id) => id.toString() === postId.toString()
    );

    if (alreadySaved) {
      user.saved = user.saved.filter(
        (id) => id.toString() !== postId.toString()
      );
    } else {
      user.saved.push(postId);
    }

    await user.save();

    // Populate saved posts (optional, depends on your frontend usage)
    const updatedUser = await User.findById(req.userId).populate("saved");

    return res.status(200).json(updatedUser);

  } catch (error) {
    console.error("❌ saved error:", error);
    return res
      .status(500)
      .json({ message: `savedPost error: ${error.message}` });
  }
};
