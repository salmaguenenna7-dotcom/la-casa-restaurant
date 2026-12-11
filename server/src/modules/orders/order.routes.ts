import { Router } from "express";
import * as orderController from "./order.controller.js";

const router = Router();
// ⚠️ Cette route doit être AVANT router.get('/:id')
router.get("/customers/list", orderController.getCustomers);

router.post("/", orderController.create);
router.get("/:id", orderController.getById);

export default router;
router.get("/", orderController.getAll); // 👈 Ajoute cette ligne

router.patch("/:id/status", orderController.updateStatus);
