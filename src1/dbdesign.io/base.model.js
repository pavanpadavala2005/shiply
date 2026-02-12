import mongoose from "mongoose";

const options = {
	timestamps: true,
	discriminatorKey: "role",
};

const baseSchema = new mongoose.Schema(
	{
		name: {
			type: String,
			required: true,
		},
		email: {
			type: String,
			required: true,
			unique: true,
			lowercase: true,
			match: [/.+\@.+\..+/, "Please enter a valid email address"],
		},
		password: {
			type: String,
			required: true,
		},
		phone: {
			type: String,
		},
		isActive: {
			type: Boolean,
			default: true,
		},
	},
	options
);

const Base = mongoose.model("Base", baseSchema);
export { Base };

// models/Account.js
const mongoose = require("mongoose");

const accountSchema = new mongoose.Schema(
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
		},

		phone: {
			type: String,
			unique: true,
		},

		password: {
			type: String,
			required: true,
			select: false,
		},

		role: {
			type: String,
			required: true,
			enum: ["USER", "SELLER", "DELIVERY_AGENT", "ADMIN"],
		},

		isVerified: {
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
	{
		timestamps: true,
		discriminatorKey: "role",
	}
);

module.exports = mongoose.model("Account", accountSchema);
