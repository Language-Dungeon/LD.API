import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { ILesson } from "@types";
import mongoose, { HydratedDocument } from "mongoose";

@Schema()
export class Lesson implements ILesson {
  @Prop({ type: mongoose.Schema.Types.String, required: true })
  title!: string;

  @Prop({ type: mongoose.Schema.Types.Boolean, required: true })
  isFinished!: boolean;

  @Prop({ type: mongoose.Schema.Types.Number, required: true })
  orderNr!: number;

  @Prop({ type: mongoose.Schema.Types.Number, required: true, index: true })
  unitId!: string;
}

export type LessonDocument = HydratedDocument<Lesson>;
export const LessonSchema = SchemaFactory.createForClass(Lesson);
