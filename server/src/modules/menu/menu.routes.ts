import { Router } from "express";
import * as menuController from "./menu.controller.js";

const router = Router();

router.get("/categories", menuController.getCategories);
router.get("/items", menuController.getItems);

export default router;
router.post("/", menuController.create);
