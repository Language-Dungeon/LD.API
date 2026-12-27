import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Unit } from "@schemas/unit";
import { UnitLean } from "@types";
import { Model } from "mongoose";
import { CreateUnitDTO, UpdateUnitDTO } from "./dto/units.dto";

@Injectable()
export class UnitsService {
  constructor(@InjectModel(Unit.name) private readonly unit: Model<Unit>) {}

  async getUnitById(id: string): Promise<UnitLean | null> {
    return await this.unit.findById(id).lean();
  }

  async create(body: CreateUnitDTO): Promise<void> {
    await this.unit.create(body);
  }

  async update(body: UpdateUnitDTO): Promise<UnitLean | null> {
    return await this.unit.findOneAndUpdate(body);
  }
}
