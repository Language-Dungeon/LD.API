import { Module } from "@nestjs/common";
import { UnitsController } from "./units.controller";
import { UnitsService } from "./units.service";
import { MongooseModule } from "@nestjs/mongoose";
import { Unit, UnitSchema } from "@schemas/unit";

@Module({
  imports: [MongooseModule.forFeature([{ name: Unit.name, schema: UnitSchema }])],
  providers: [UnitsService],
  controllers: [UnitsController],
})
export class UnitsModule {}
