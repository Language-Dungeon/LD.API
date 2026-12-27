import { Lesson } from "@schemas/lesson";
import mongoose from "mongoose";

export interface ILesson {
  title: string;
  isFinished: boolean;
  orderNr: number;
  unitId: string;
}

export type LessonLean = Lesson & {
  _id: mongoose.Types.ObjectId;
  __v: number;
};
