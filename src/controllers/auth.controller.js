import { Customer } from "../models/customer.model.js";

const register = async (req, res) => {
	try {
		const role = req.body.role;

		switch (role) {
			case "customer": {
				const { name, email, phone, gender, password, confirmPassword, role } = req.body;
				if (password !== confirmPassword) {
					return res.status(400).json({ message: "Passwords do not match" });
				}
				const newCustomer = new Customer({
					name,
					email,
					phone,
					gender,
					password,
					role,
				});

				newCustomer.save();
				res.status(200).json({
					message: "Customer registered successfully",
					customer: newCustomer,
				});
			}
			default:
				res.status(400).json({
					message: "Invalid role specified",
				});
		}
	} catch (error) {
		res.status(500).json({ message: "Internal server error" });
	}
};
