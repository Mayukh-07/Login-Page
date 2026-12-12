import mongoose, { model } from "mongoose";
const { Schema } = mongoose;

const userSchema = new Schema({
  fname: String,
  lname: String,
  email: String,
  pwd: String,
});

export default mongoose.models.User || model("User", userSchema);