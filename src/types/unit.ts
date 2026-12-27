import { Unit } from "@schemas/unit";
import mongoose from "mongoose";

export interface IUnit {
  title: string;
  orderNr: number;
}

export type UnitLean = Unit & {
  _id: mongoose.Types.ObjectId;
  __v: number;
};
