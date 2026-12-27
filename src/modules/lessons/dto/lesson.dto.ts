import { IsString, IsBoolean, IsNumber, MaxLength, IsNotEmpty } from "class-validator";
import { ILesson } from "@types";

export class LessonDTO implements ILesson {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  title!: string;

  @IsBoolean()
  @IsNotEmpty()
  isFinished!: boolean;

  @IsNumber()
  @IsNotEmpty()
  @MaxLength(255)
  unitId!: string;

  @IsNumber()
  @IsNotEmpty()
  orderNr!: number;
}
