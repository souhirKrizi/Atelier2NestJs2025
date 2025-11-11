
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateUserDto {
  @IsString({ message: "Le nom d'utilisateur doit être une chaîne de caractères." })
  @IsNotEmpty({ message: "Le nom d'utilisateur est requis." })
  username: string;

  @IsEmail({}, { message: "L'email doit être une adresse email valide." })
  @IsNotEmpty({ message: "L'email est requis." })
  email: string;

  @IsString({ message: "Le status doit être une chaîne de caractères." })
  @IsNotEmpty({ message: "Le status est requis." })
  status: string;
}
