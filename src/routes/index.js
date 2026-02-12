import { Router } from "express";

import authRoutes from "./auth.routes.js";
import accountRoutes from "./account.routes.js";
import productRoutes from "./product.routes.js";
import categoryRoutes from "./category.routes.js";
import orderRoutes from "./order.routes.js";
import cartRoutes from "./cart.routes.js";
import wishlistRoutes from "./wishlist.routes.js";
import addressRoutes from "./address.routes.js";
import inventoryRoutes from "./inventory.routes.js";
import notificationRoutes from "./notification.routes.js";
import warehouseRoutes from "./warehouse.routes.js";
import deliveryRoutes from "./delivery.routes.js";
import adminRoutes from "./admin.routes.js";

const router = Router();

router.use("/auth", authRoutes);
router.use("/accounts", accountRoutes);
router.use("/products", productRoutes);
router.use("/categories", categoryRoutes);
router.use("/orders", orderRoutes);
router.use("/carts", cartRoutes);
router.use("/wishlists", wishlistRoutes);
router.use("/addresses", addressRoutes);
router.use("/inventory", inventoryRoutes);
router.use("/notifications", notificationRoutes);
router.use("/warehouse", warehouseRoutes);
router.use("/delivery", deliveryRoutes);
router.use("/admin", adminRoutes);

export default router;
