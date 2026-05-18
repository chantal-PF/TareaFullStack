import mongoose from "mongoose";

const userSchema = new mongoose.Schema({

  username: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    match: /@/
  },

  password: {
    type: String,
    required: true
  },

  age: {
    type: Number,
    min: 18,
    max: 60
  },

  role: {
    type: String,
    enum: ["admin", "user"]
  }

});

export default mongoose.model("User", userSchema);