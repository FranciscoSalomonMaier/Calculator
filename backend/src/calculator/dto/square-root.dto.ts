import { ApiProperty } from "@nestjs/swagger";
import { IsNumber } from "class-validator";

export class SquareRootDto {
    @IsNumber()
    @ApiProperty({
        description: 'Número cujo a raiz quadrada será calculada',
        example: 81,
        type: Number,
        minimum: 0,
    })
    a!: number;
}