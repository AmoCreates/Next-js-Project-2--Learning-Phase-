import mongoose from "mongoose";

interface IUser {
  name: string;
  image: string;
  email?: string; // optional
  password: string;
  _id?: mongoose.Types.ObjectId; // optional
  createdAt?: Date; // optional
  updatedAt?: Date; // optional
}

const userSchema = new mongoose.Schema<IUser>(
  {
    image: String,

    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: false,
    },
  },
  { timestamps: true },
);

const User = mongoose.models?.User || mongoose.model("User", userSchema);
export default User;