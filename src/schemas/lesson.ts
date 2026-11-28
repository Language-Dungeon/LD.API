import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import mongoose, { HydratedDocument } from "mongoose";

interface ILesson {
  title: string;
  isFinished: false;
  orderNr: number;
}

@Schema()
export class Lesson implements ILesson {
  @Prop({ type: mongoose.Schema.Types.String, required: true })
  title!: string;

  @Prop({ type: mongoose.Schema.Types.Boolean, required: true })
  isFinished!: false;

  @Prop({ type: mongoose.Schema.Types.Number, required: true })
  orderNr!: number;
}

export type AuthTypeDocument = HydratedDocument<Lesson>;
export const AuthTypeSchema = SchemaFactory.createForClass(Lesson);
