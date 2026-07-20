import moongoose from "mongoose";

export const connectDatabase=async() => {
    try {  
    const res =await mongoose.connect(process.env.MONGODB_URI)
    console.log("mongodb connected")
}catch (error) {
    console.log(error.message)
}


}