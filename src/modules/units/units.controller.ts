import { Body, Controller, Get, HttpCode, Param, Post } from "@nestjs/common";
import { ROUTES, UnitLean } from "@types";
import { UnitsService } from "./units.service";
import { CreateUnitDTO } from "./dto/units.dto";

@Controller(ROUTES.UNITS.BASE)
export class UnitsController {
  constructor(private readonly unit: UnitsService) {}

  @Get(ROUTES.UNITS.GET_BY_ID)
  @HttpCode(200)
  async getUnitById(@Param(":id") id: string): Promise<UnitLean | null> {
    return await this.unit.getUnitById(id);
  }

  @Post()
  @HttpCode(200)
  async create(@Body() body: CreateUnitDTO): Promise<void> {
    return await this.unit.create(body);
  }
}
