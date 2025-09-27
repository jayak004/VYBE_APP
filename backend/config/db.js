// import mongoose from "mongoose";

// const connectDb = async() =>{
//     try {
//          await mongoose.connect(process.env.MONGODB_URL)
        

//          console.log("db connected")
//     } catch (error) {
//         console.log("db error")
//         console.log(error)
//     }
// }

// export default connectDb;


import mongoose from "mongoose";

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL, {
    //   useNewUrlParser: true,
    //   useUnifiedTopology: true,
      family: 4 // ✅ Force IPv4 to avoid IPv6 timeout issues
    });

    console.log("✅ DB Connected");
  } catch (error) {
    console.log("❌ DB Error");
    console.error(error);
  }
};

export default connectDb;
