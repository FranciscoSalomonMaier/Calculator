import { ApiProperty } from "@nestjs/swagger";
import { IsNumber } from "class-validator";

export class CalculateDto {
    @ApiProperty({
        description: 'Primeiro operando',
        example: 10,
        type: Number
    })
    @IsNumber()
    a!: number;
    
    @ApiProperty({
        description: 'Segundo operando',
        example: 10,
        type: Number
    })
    @IsNumber()
    b!: number;
}