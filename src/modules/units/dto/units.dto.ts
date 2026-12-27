import { IsNotEmpty, IsNumber, IsString, MaxLength } from "class-validator";
import { IUnit } from "@types";
import { PartialType } from "@nestjs/mapped-types";

export class CreateUnitDTO implements IUnit {
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  title!: string;

  @IsNumber()
  @IsNotEmpty()
  orderNr!: number;
}

export class UpdateUnitDTO extends PartialType(CreateUnitDTO) {}
