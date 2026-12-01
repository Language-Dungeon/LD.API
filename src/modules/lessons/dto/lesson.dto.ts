import { IsString, IsBoolean, IsNumber } from "class-validator";
import { ILesson } from "@types";

export class LessonDTO implements ILesson {
  @IsString()
  title!: string;

  @IsBoolean()
  isFinished!: false;

  @IsNumber()
  unitId!: number;

  @IsNumber()
  orderNr!: number;
}
