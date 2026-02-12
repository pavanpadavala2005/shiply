import mongoose from "mongoose";

const GENDERS = { MALE: "MALE", FEMALE: "FEMALE", OTHER: "OTHER" };
const ACCOUNT_ROLES = {
	CUSTOMER: "customer",
	SELLER: "seller",
	WAREHOUSE_AGENT: "warehouse_agent",
	DELIVERY_AGENT: "delivery_agent",
	// ADMIN: "admin",
};

const baseAccountOptions = {
	timestamps: true,
	discriminatorKey: "role",
};

const baseAccountSchema = new mongoose.Schema(
	{
		name: {
			type: String,
			required: true,
			trim: true,
		},

		email: {
			type: String,
			required: true,
			unique: true,
			lowercase: true,
			match: [
				/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
				"Please fill a valid email address",
			],
		},

		phone: {
			type: String,
			required: true,
			unique: true,
			match: [/^\d+$/, "Phone number must contain only digits"],
			minLength: [10, "Phone number must be at least 10 digits long"],
		},

		password: {
			type: String,
			required: true,
			minLength: [6, "Password must be at least 6 characters long"],
		},

		gender: {
			type: String,
			enum: GENDERS,
			default: GENDERS.MALE,
		},

		dob: {
			type: Date,
		},

		role: {
			type: String,
			enum: ACCOUNT_ROLES,
			required: true,
			default: ACCOUNT_ROLES.CUSTOMER,
		},

		profilePicture: {
			type: String,
			match: [
				/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
				"Please fill a valid image URL",
			],
		},

		isEmailVerified: {
			type: Boolean,
			default: false,
		},

		isPhoneVerified: {
			type: Boolean,
			default: false,
		},

		isBlocked: {
			type: Boolean,
			default: false,
		},

		lastLogin: {
			type: Date,
		},
	},
	baseAccountOptions
);

export const BaseAccount = mongoose.model("BaseAccount", baseAccountSchema);

import mongoose from "mongoose";
import { BaseAccount } from "./baseAccount.model.js";

const customerSchema = new mongoose.Schema({
	savedAddresses: [
		{
			type: mongoose.Schema.Types.ObjectId,
			ref: "DeliveryAddress",
		},
	],

	notifications: [
		{
			type: mongoose.Schema.Types.ObjectId,
			ref: "Notification",
		},
	],

	wishlist: [
		{
			type: mongoose.Schema.Types.ObjectId,
			ref: "Wishlist",
		},
	],

	cart: {
		type: mongoose.Schema.Types.ObjectId,
		ref: "Cart",
	},

	orders: [
		{
			type: mongoose.Schema.Types.ObjectId,
			ref: "Order",
		},
	],

	preferences: {
		emailNotifications: {
			type: Boolean,
			default: true,
		},
		mobileNotifications: {
			type: Boolean,
			default: true,
		},
	},
});
export const Customer = BaseAccount.discriminator("customer", customerSchema);
