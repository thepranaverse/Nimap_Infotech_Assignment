// used for auth..
import mongoose from "mongoose";

// creating schema(properties of user)
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
  role: {
    type : "String",
    enum: ["user", "admin"],
    default : "user"
  },
});

const userModel = mongoose.model("user", userSchema);

export default userModel;
