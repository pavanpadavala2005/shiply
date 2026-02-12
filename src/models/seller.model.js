import mongoose from "mongoose";
const { BaseAccount } = require("./baseAccount.model.js");

const sellerSchema = new mongoose.Schema(
	{
		shopName: {
			type: String,
			required: true,
			trim: true,
		},

		shopDescription: {
			type: String,
			required: true,
		},

		gstNumber: {
			type: String,
			unique: true,
			required: true,
			match: /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/,
		},

		logoImage: {
			type: String,
			match: /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/,
		},

		address: {
			type: mongoose.Schema.Types.ObjectId,
			ref: "SellerAddress",
		},

		products: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "Product",
			},
		],

		totalOrders: {
			type: Number,
			default: 0,
		},

		rating: {
			type: Number,
			default: 0,
		},

		isApproved: {
			type: Boolean,
			default: false,
		},

		bankDetails: [
			{
				type: mongoose.Schema.Types.ObjectId,
				ref: "BankAccount",
			},
		],
	},
	{
		timestamps: true,
	}
);

const Seller = BaseAccount.discriminator("Seller", sellerSchema);

module.exports = { Seller };
