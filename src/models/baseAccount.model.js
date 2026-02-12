import mongoose from "mongoose";

const accountRoles = {
	CUSTOMER: "customer",
	SELLER: "seller",
	WAREHOUSE_AGENT: "warehouse_agent",
	DELIVERY_AGENT: "delivery_agent",
	ADMIN: "admin",
};

const baseAccount = new mongoose.Schema(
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
				"^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$",
				"Please fill a valid email address",
			],
		},
		phone: {
			type: String,
			required: true,
			minLength: [10, "Phone number must be at least 10 digits long"],
			match: [/^\d+$/, "Phone number must contain only digits"],
		},
		gender: {
			type: String,
			enum: ["M", "F"],
			required: true,
		},
		password: {
			type: String,
			required: true,
			minLength: [6, "Password must be at least 6 characters long"],
			// select: false,
		},
		dob: {
			type: Date,
		},
		role: {
			type: String,
			enum: accountRoles,
			default: accountRoles.CUSTOMER,
			required: true,
		},
		profilePicture: {
			type: String,
			match: [
				/^(?:(?:https?|ftp):\/\/)?[\w.-]+(?:\.[\w\.-]+)+[\w\-\._~:/?#\[\]@!$&'()*+,;=.]+$/,
				"Please fill a valid image URL",
			],
		},
		isEmailVerified: {
			type: Boolean,
			default: false,
		},
		isMobileVerified: {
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

const BaseAccount = mongoose.model("BaseAccount", baseAccount);

export { BaseAccount };
