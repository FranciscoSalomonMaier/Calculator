import { IsNumber } from "class-validator";

export class CalculateDto {
    @IsNumber()
    a!: number;
    
    @IsNumber()
    b!: number;
}