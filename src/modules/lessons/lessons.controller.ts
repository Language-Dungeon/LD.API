import { Controller, Get, Param } from "@nestjs/common";
import { ROUTES } from "@types";
import { LessonsService } from "./lessons.service";

@Controller(ROUTES.LESSONS.BASE)
export class LessonsController {
  constructor(private readonly lesssons: LessonsService) {}

  @Get(ROUTES.LESSONS.GET_BY_ID)
  async findOne(@Param("id") id: string) {
    return await this.lesssons.findOne(id);
  }

  @Get(ROUTES.LESSONS.GET_BY_UNIT_ID)
  async findByUnitId(@Param("id") id: string) {
    return await this.lesssons.findAllByUnitId(id);
  }
}
