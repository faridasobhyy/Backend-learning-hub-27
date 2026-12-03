import jwt from "jsonwebtoken";

export interface TokenPayload {
  id: string;
  email: string;
  role: string;
}

export const generateToken = (payload: TokenPayload): string => {
  // TODO: jwt.sign with process.env.JWT_SECRET, expiresIn "1h"
   return jwt.sign(payload, process.env.JWT_SECRET as string, { expiresIn: "1h" });
};

export const verifyToken = (token: string): TokenPayload => {
  // TODO: jwt.verify with process.env.JWT_SECRET
  try{
  return jwt.verify(token, process.env.JWT_SECRET as string) as TokenPayload;}

  // TODO: throw if invalid/expired
  catch(error){
    throw new Error("Invalid or expired token")
  }
};
