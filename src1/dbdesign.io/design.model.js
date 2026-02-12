import mongoose from "mongoose";

const baseNotificationSchema = new mongoose.Schema({
	title: {
		type: String,
		required: true,
	},
	message: {
		type: String,
		required: true,
	},
	priority: {
		type: String,
		enum: ["low", "medium", "high"],
	},
});

const PRODUCTS = {
	ELECTRONICS: "electronics",
	FASHION: "fashion",
	HOME: "home",
	BEAUTY: "beauty",
	SPORTS: "sports",
	BOOKS: "books",
};

const productSchema = new mongoose.Schema({
	name: {
		type: String,
		required: true,
	},
	description: {
		type: String,
	},
	price: {
		type: Number,
		required: true,
		min: 0,
	},
	category: {
		type: String,
		enum: PRODUCTS,
	},
	inStock: {
		type: Boolean,
		default: true,
	},
});
