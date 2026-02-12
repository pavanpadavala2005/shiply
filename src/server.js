import app from "./app.js";
import connectDB from "./src/config/db.js";

app.listen(process.env.PORT || 3000, () => {
	connectDB();
	console.log(`Server is running on port http://localhost:${process.env.PORT || 3000}`);
});
