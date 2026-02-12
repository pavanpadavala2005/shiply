import mongoose from "mongoose";
import { BaseAccount } from "./baseAccount.model.js";

const customerSchema = new mongoose.Schema({
	savedAddresses: {
		type: [mongoose.Schema.Types.ObjectId],
		ref: "Address",
	},
	notifications: {
		type: [mongoose.Schema.Types.ObjectId],
		ref: "Notification",
	},
	cart: {
		type: mongoose.Schema.Types.ObjectId,
		ref: "Cart",
	},
	wishlist: {
		type: [mongoose.Schema.Types.ObjectId],
		ref: "Wishlist",
	},
	orders: {
		type: [mongoose.Schema.Types.ObjectId],
		ref: "Order",
	},
});

const Customer = BaseAccount.discriminator("Customer", customerSchema);
export { Customer };
