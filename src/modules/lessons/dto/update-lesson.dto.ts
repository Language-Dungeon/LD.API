import { PartialType } from "@nestjs/mapped-types";
import { LessonDTO } from "./lesson.dto";

export class UpdateLessonDto extends PartialType(LessonDTO) {}
