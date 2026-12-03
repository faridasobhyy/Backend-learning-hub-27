import { Request, Response, NextFunction } from "express";

export const logger = (req: Request, res: Response, next: NextFunction): void => {
  // TODO: console.log method, url, and ISO timestamp

  console.log(
    req.method,
    req.url,
    new Date().toISOString()
  );

  // TODO: call next()
  next()
};
