import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { IUnit } from "@types";
import mongoose, { HydratedDocument } from "mongoose";

@Schema({ timestamps: true })
export class Unit implements IUnit {
  @Prop({ type: mongoose.Schema.Types.String, required: true, trim: true })
  title!: string;

  @Prop({ type: mongoose.Schema.Types.Number, required: true, index: true })
  orderNr!: number;
}

export type UnitDocument = HydratedDocument<Unit>;
export const UnitSchema = SchemaFactory.createForClass(Unit);
