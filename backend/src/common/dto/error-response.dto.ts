import { ApiProperty } from "@nestjs/swagger";

export class ErrorResponseDto {
    @ApiProperty({
        description: 'Indica que a operação falhou',
        type: Boolean,
        example: false
    })
    success!: false;

    @ApiProperty({
        description: 'Código de status HTTP',
        type: Number,
        example: 400
    })
    statusCode!: number;

    @ApiProperty({
        description: 'Mensagem ou mensagens de erro',
        oneOf: [
            {
                type: 'string',
                items: {
                    type: 'string',
                },
            },
        ],
        example: 'Não é possível dividir por zero.',
    })
    message!: string | string[];

     @ApiProperty({
        description: 'Data e hora da ocorrência',
        type: String,
        format: 'date-time',
        example: '2026-12-11T15:00:00.000Z',
    })
    timestamp!: string;

    @ApiProperty({
        description: 'Caminho da requisição',
        type: String,
        example: '/calculator/division',
    })
    path!: string;
}