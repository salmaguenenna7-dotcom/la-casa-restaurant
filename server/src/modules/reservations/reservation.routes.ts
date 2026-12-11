import { Router } from "express";
import * as reservationController from "./reservation.controller.js";

const router = Router();

router.post("/", reservationController.create);

export default router;
router.get("/", reservationController.getAll);
