import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Lesson } from "@schemas/lesson";
import { LessonLean } from "@types";
import { Model } from "mongoose";

@Injectable()
export class LessonsService {
  constructor(@InjectModel(Lesson.name) private readonly lessons: Model<Lesson>) {}

  async findOne(id: string): Promise<LessonLean | null> {
    return await this.lessons.findById(id).lean();
  }

  async findAllByUnitId(uId: string): Promise<LessonLean[] | null> {
    return await this.lessons.find({ unitId: uId }).lean();
  }
}
