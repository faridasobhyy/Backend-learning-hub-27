import { Request, Response } from "express";
import { User } from "../models/user.model";
import bcrypt from 'bcryptjs';
import { generateToken } from "../utils/token";
export const register = async (req: Request, res: Response): Promise<Response> => {
  try{

  
  // TODO: read name, email, password from req.body
  const {name,email,password}= req.body

  // TODO: missing fields -> 400
  if(!name || !email || !password){
    return res.status(400).json({ message: "all fields are required" });

  }
  // TODO: email already exists -> 400
  const foundEmail=await User.findOne({email})
if(foundEmail){
    return res.status(400).json({ message: "email already exists" });

}
  // TODO: hash password with bcrypt (10 rounds)
const hash=await bcrypt.hash(password,10)
  // TODO: User.create(...)
  await User.create({name,email,password:hash})
  // TODO: 201 { message: "User registered successfully" }
 return res.status(201).json( {message: "User registered successfully"});

  }
  // TODO: wrap in try/catch -> 500
  catch(error){
    return res.status(500).json({ message: "server error" });
  }

};

export const login = async (req: Request, res: Response): Promise<Response> => {
  try{
  // TODO: read email, password from req.body
  const {email,password}= req.body

  // TODO: find user by email; not found -> 401 "Invalid credentials"
  const foundUser=await User.findOne({email})
  if(!foundUser){
    return res.status(401).json({ message: "invalid credentials" });

  }

  // TODO: bcrypt.compare; mismatch -> 401 "Invalid credentials"
  const match=await bcrypt.compare(password,foundUser.password)
  if(!match){
    return res.status(401).json({ message: "invalid credentials" });

  }
  // TODO: generateToken({ id, email, role })
  const token=generateToken({ id: foundUser._id.toString(), email: foundUser.email, role: foundUser.role })
  // TODO: 200 { token }
 return res.status(200).json( {token});
  }
  // TODO: wrap in try/catch -> 500
    catch(error){
    return res.status(500).json({ message: "server error" });
  }
};
