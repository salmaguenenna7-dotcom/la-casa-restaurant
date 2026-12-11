import { Request, Response, NextFunction } from "express";
import * as orderService from "./order.service.js";

export async function create(req: Request, res: Response, next: NextFunction) {
  try {
    console.log("Données reçues :", req.body);
    const order = await orderService.createOrder(req.body);
    res.status(201).json(order);
  } catch (error) {
    console.error("ERREUR COMMANDE:", error);
    next(error);
  }
}

export async function getById(req: Request, res: Response, next: NextFunction) {
  try {
    const order = await orderService.getOrderById(Number(req.params.id));
    res.json(order);
  } catch (error) {
    next(error);
  }
}
export async function getAll(req: Request, res: Response, next: NextFunction) {
  try {
    const orders = await orderService.getAllOrders();
    res.json(orders);
  } catch (error) {
    next(error);
  }
}
export async function updateStatus(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const order = await orderService.updateOrderStatus(
      Number(req.params.id),
      req.body.status,
    );
    res.json(order);
  } catch (error) {
    next(error);
  }
}
export async function getCustomers(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const customers = await orderService.getUniqueCustomers();
    res.json(customers);
  } catch (error) {
    next(error);
  }
}
