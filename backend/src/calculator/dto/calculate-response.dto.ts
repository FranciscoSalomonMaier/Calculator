import { ApiProperty } from "@nestjs/swagger";

export class CalculateResponseDto {
    @ApiProperty({
        description: 'Resultado da operação matemática',
        example: 15,
        type: Number
    })
    result!: number;
}