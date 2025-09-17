import { IsNotEmpty, IsString } from 'class-validator';

export class StoreTaskDTO {
  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  description: string;
}
