import { Body, Controller } from "@nestjs/common";
import { UsersService } from "./users.service";
import { CurrentUser } from "@common/decorators";
import { IAuthUser } from "@types";

@Controller("users")
export class UsersController {
  constructor(private readonly users: UsersService) {}

  // @Post()
  // create(@Body() createUserDto: CreateUserDto) {
  //   return this.usersService.create(createUserDto);
  // }

  // @Get()
  // findAll() {
  //   return this.usersService.findAll();
  // }

  // @Get(":id")
  // findOne(@Param("id") id: string) {
  //   return this.usersService.findOne(id);
  // }

  // @Patch(":id")
  // update(@Param("id") id: string, @Body() updateUserDto: UpdateUserDto) {
  //   return this.usersService.update(id, updateUserDto);
  // }

  // @Delete(":id")
  // remove(@Param("id") id: string) {
  //   return this.usersService.remove(id);
  // }

  async changeProgress(@CurrentUser() user: IAuthUser, @Body() body: object) {
    //TODO: dto
    return await this.users.changeProgress(user.id, body);
  }
}
