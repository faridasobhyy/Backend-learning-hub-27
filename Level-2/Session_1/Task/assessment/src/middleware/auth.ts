import { Request, Response, NextFunction } from "express";
import { TokenPayload, verifyToken } from "../utils/token";
import { JwtPayload } from "jsonwebtoken";
import jwt from "jsonwebtoken";




export const authMiddleware = (req: Request, res: Response, next: NextFunction): void => {
  // TODO: read "Authorization: Bearer <token>" header
  // TODO: no header -> 401 { message: "No token provided" }
  // TODO: verify the token; invalid/expired -> 401
  // TODO: attach decoded payload to req.user, then next()
     const authHeader = req.headers.authorization
   
  

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
         res.status(401).json({ message: "Access denied. No token provided" });
         return
    }

      const token = authHeader.split(" ")[1];

      
    try{
        req.user = verifyToken(token as string)
        next()
    }
    catch(error){
         res.status(401).json({ message: "Invalid or expired token" });
         return
    }
};

// BONUS
export const requireRole = (role: string) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    // TODO: if req.user.role !== role -> 403 { message: "Forbidden" }
    // TODO: otherwise next()
    throw new Error("Not implemented");
  };
};
