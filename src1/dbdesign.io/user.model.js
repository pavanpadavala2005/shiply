import mongoose from "mongoose";
import { Base } from "./base.model.js";

const userSchema = new mongoose.Schema(
	{
		status: {
			type: String,
			enum: ["active", "inactive", "suspended"],
			default: "active",
		},
		cart: [
			{
				product: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
				quantity: { type: Number, default: 1 },
			},
		],
		wishlist: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "Product",
			},
		],
		orders: [{ type: mongoose.Schema.Types.ObjectId, ref: "Order" }],
		notifications: [{ type: mongoose.Schema.Types.ObjectId, ref: "Notification" }],
		preferences: {
			emailNotifications: {
				type: Boolean,
				default: true,
			},
			smsNotifications: {
				type: Boolean,
				default: false,
			},
			pushNotifications: {
				type: Boolean,
				default: false,
			},
		},
		savedAddresses: [{ type: mongoose.Schema.Types.ObjectId, ref: "Address" }],
	},
	options
);

const User = Base.discriminator("User", userSchema);
export { User };
