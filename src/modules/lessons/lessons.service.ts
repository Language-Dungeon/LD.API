import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Lesson } from "@schemas/lesson";
import { Model } from "mongoose";

@Injectable()
export class LessonsService {
  constructor(@InjectModel(Lesson.name) private readonly lessons: Model<Lesson>) {}

  async findOne(id: string) {
    return await this.lessons.findById(id).lean();
  }

  async findAllByUnitId(uId: number) {
    return await this.lessons.find({ unitId: uId }).lean();
  }
}
