import { Request, Response } from "express";
import { Treasure } from "../models/treasure.model";

export const getAllTreasures = async (req: Request, res: Response): Promise<Response> => {
  try{

  
  // TODO: read optional req.query.category
  const {category}= req.query
  // TODO: build filter; Treasure.find(filter)
  let filter={category}
  let treasures
if (category&& typeof category==="string"){
   treasures=await Treasure.find(filter)
}
else{
   treasures=await Treasure.find()

}
  // TODO: 200 { message, treasures }
 return res.status(200).json( treasures );
  }
  catch(error){
    return res.status(500).json({ message: "server error" });
  }
};

export const createTreasure = async (req: Request, res: Response): Promise<Response> => {
  try{
  // TODO: read name, category, value, description from req.body
  const {name, category, value, description}= req.body

  // TODO: Treasure.create(...)
  const treasure=await Treasure.create({name, category, value, description})
  // TODO: 201 { message, treasure }
 return res.status(201).json({ message: "created successfully" ,treasure});
  }
  // TODO: wrap in try/catch -> 500
   catch(error){
    return res.status(500).json({ message: "server error" });
  }

};

// BONUS
export const getTreasureById = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read req.params.id, Treasure.findById
  try{
  const id=req.params.id
  const treasure=await Treasure.findById(id)
  if(!treasure){
 return res.status(404).json({message:"not found"} );

  }
 return res.status(200).json( {treasure});

}

  // TODO: not found -> 404
  // TODO: 200 { treasure }
   catch(error){
    return res.status(500).json({ message: "server error" });
  }
};
