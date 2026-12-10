import { IsNumber } from "class-validator";

export class SquareRootDto {
    @IsNumber()
    a!: number;
}