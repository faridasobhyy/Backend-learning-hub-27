import mongoose, { Document, Schema } from "mongoose";

export interface ITreasure extends Document {
  name: string;
  category: string;
  value: number;
  description?: string;
}

// TODO: treasureSchema
//   name:        String, required
//   category:    String, required
//   value:       Number, required
//   description: String, optional
const treasureSchema=new Schema<ITreasure>({
name:{type:String,required:true},
category:{type:String,required:true},
value:{type:Number,required:true},
description:{type:String},


})

export const Treasure = mongoose.model<ITreasure>("Treasure",treasureSchema);
