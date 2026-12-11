import { Request, Response, NextFunction } from "express";
import * as menuService from "./menu.service.js";

export async function getCategories(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const categories = await menuService.getAllCategories();
    res.json(categories);
  } catch (error) {
    next(error);
  }
}

export async function getItems(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const { category, search } = req.query;
    const items = await menuService.getAllMenuItems(
      category as string | undefined,
      search as string | undefined,
    );
    res.json(items);
  } catch (error) {
    next(error);
  }
}
export async function create(req: Request, res: Response, next: NextFunction) {
  try {
    const item = await menuService.createMenuItem(req.body);
    res.status(201).json(item);
  } catch (error) {
    next(error);
  }
}
