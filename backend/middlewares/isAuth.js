// import jwt from "jsonwebtoken"

// const isAuth = async (req,resizeBy,next)=>{
//     try {
//         const token =req.cookies.token
//         if(!token){
//            return res.status(400).json({message:"token is not found"})
//         }
//           const verifyToken = await jwt.verify(token,process.env.JWT_SECRET)

//           req.userId = verifyToken.userId
//           next()

//     } catch (error) {
//         return res.status(500).json({message:`is auth error ${error}`})
//     }
// }

// export default isAuth

// import jwt from "jsonwebtoken";

// const isAuth = async (req, res, next) => {
//   try {
//     const token = req.cookies.token; // Ensure cookie-parser is used in server
//     if (!token) {
//       return res.status(401).json({ message: "No token provided" });
//     }

//     const decoded = jwt.verify(token, process.env.JWT_SECRET);

//     // Adjust based on your JWT payload key
//     req.userId = decoded.userId || decoded.id;

//     if (!req.userId) {
//       return res.status(401).json({ message: "Invalid token payload" });
//     }

//     next();
//   } catch (error) {
//     console.error("❌ isAuth error:", error);
//     return res.status(401).json({ message: "Unauthorized", error: error.message });
//   }
// };

// export default isAuth;

import jwt from "jsonwebtoken";

const isAuth = async (req, res, next) => {
  try {
    const token = req.cookies.token; // make sure cookie-parser is used
    if (!token) {
      return res.status(401).json({ message: "No token provided" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    req.userId = decoded.userId; // ✅ always use userId since that's what you sign

    if (!req.userId) {
      return res.status(401).json({ message: "Invalid token payload" });
    }

    next();
  } catch (error) {
    console.error("❌ isAuth error:", error);
    return res.status(401).json({ message: "Unauthorized", error: error.message });
  }
};

export default isAuth;
