import { Request, Response, NextFunction } from "express";
import * as reservationService from "./reservation.service.js";

export async function create(req: Request, res: Response, next: NextFunction) {
  try {
    const reservation = await reservationService.createReservation(req.body);
    res.status(201).json(reservation);
  } catch (error) {
    next(error);
  }
}
export async function getAll(req: Request, res: Response, next: NextFunction) {
  try {
    const reservations = await reservationService.getAllReservations();
    res.json(reservations);
  } catch (error) {
    next(error);
  }
}
