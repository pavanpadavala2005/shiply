import mongoose from "mongoose";
import { User } from "./user.model";

const sellerSchema = new mongoose.Schema({});

const Seller = User.discriminator("Seller", sellerSchema);
export { Seller };
