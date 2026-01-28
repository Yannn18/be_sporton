import mongoose, { Schema, Document } from "mongoose";
import { timeStamp } from "node:console";
import { emitWarning } from "node:process";

export interface IUser extends Document {
  email: string;
  password: string;
  name: string;
}

const UserSchema: Schema = new Schema(
  {
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    name: { type: String, required: true },
  },
  { timestamps: true },
);

export default mongoose.model<IUser>("User", UserSchema);
