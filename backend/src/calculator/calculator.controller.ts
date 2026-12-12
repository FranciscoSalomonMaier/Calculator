import { Body, Controller, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post } from "@nestjs/common";
import { CalculatorService } from "./calculator.service.js";
import { CalculateDto } from "./dto/calculate.dto.js";
import { SquareRootDto } from "./dto/square-root.dto.js";
import { ApiBadRequestResponse, ApiBody, ApiExtraModels, ApiOkResponse, ApiOperation, ApiResponse, ApiTags, getSchemaPath } from "@nestjs/swagger";
import { CalculateResponseDto } from "./dto/calculate-response.dto.js";
import { ErrorResponseDto } from "../common/dto/error-response.dto.js";

@ApiExtraModels(ErrorResponseDto)
@ApiTags('Operações matemáticas')
@Controller('calculator')
export class CalculatorController {
    constructor(
        private readonly calculatorService: CalculatorService
    ){}

    @Get()
    index() {
        return {
            message: 'Calculator API'
        };
    }

    @Get('test/:id')
    test_1(@Param('id') id:number) {
        return {
            value: id,
            type: typeof id
        }
    }

    @Post('addition')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({
        summary: 'Realizar adição',
        description: 'Recebe dois números e retorna a soma'
    })
    //@ApiResponse({
    //    status: 200
    //}) -> equivale a: 
    @ApiOkResponse({
        description: 'Adição realizada com sucesso.',
        type: CalculateResponseDto,
    })
    @ApiBadRequestResponse({
        description: 'Dados de entrada inválidos',
        type: ErrorResponseDto
    })
    addition(@Body() body: CalculateDto): CalculateResponseDto {
        const result = this.calculatorService.addition(body.a, body.b);
        return { result: result }; 
    }

    @Post('subtraction')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({
        summary: 'Realizar subtração',
        description: 'Recebe dois números e retorna a subtração'
    })
    @ApiOkResponse({
        description: 'Subtração realizada com sucesso.',
        type: CalculateResponseDto,
    })
    @ApiBadRequestResponse({
        description: 'Dados de entrada inválidos',
        type: ErrorResponseDto
    })
    subtraction(@Body() body: CalculateDto): CalculateResponseDto {
        const result = this.calculatorService.subtraction(body.a, body.b);
        return { result: result };
    }

    @Post('multiplication')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({
        summary: 'Realizar multiplicação',
        description: 'Recebe dois números e retorna a multiplicação'
    })
    @ApiOkResponse({
        description: 'Multiplicação realizada com sucesso.',
        type: CalculateResponseDto,
    })
    @ApiBadRequestResponse({
        description: 'Dados de entrada inválidos',
        type: ErrorResponseDto
    })
    multiplication(@Body() body: CalculateDto): CalculateResponseDto {
        const result = this.calculatorService.multiplication(body.a, body.b);
        return { result: result };
    }

    @Post('division')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({
        summary: 'Realizar divisão',
        description: 'Divide a por b. O divisor não pode ser zero'
    })
    @ApiOkResponse({
        description: 'Divisão realizada com sucesso.',
        type: CalculateResponseDto,
    })
    @ApiBadRequestResponse({
        description: 'Dados inválidos ou divisão por zero.',
        content: {
            'application/json': {
            schema: {
                $ref: getSchemaPath(ErrorResponseDto),
            },
            examples: {
                divisionByZero: {
                summary: 'Divisão por zero',
                value: {
                    success: false,
                    statusCode: 400,
                    message: 'Não é possível dividir por zero.',
                    timestamp: '2026-12-11T15:00:00.000Z',
                    path: '/calculator/division',
                },
                },
                validationError: {
                summary: 'Falha de validação',
                value: {
                    success: false,
                    statusCode: 400,
                    message: [
                    'a must be a number conforming to the specified constraints',
                    ],
                    timestamp: '2026-12-11T15:00:00.000Z',
                    path: '/calculator/division',
                },
                },
            },
            },
        },
    })
    division(@Body() body: CalculateDto): CalculateResponseDto {
        const result = this.calculatorService.division(body.a, body.b);
        return { result: result };
    }

    @Post('percentage')
    @HttpCode(HttpStatus.OK)
    @ApiOperation({
        summary: 'Realizar porcentagem',
        description: 'Recebe dois números e retorna a porcentagem'
    })
    @ApiBody({
        type: CalculateDto,
        description: 'a é o percentual e b é o valor base',
        examples: {
            percentage: {
                summary: 'Calcular 20% de 150',
                value: {
                    a: 20,
                    b: 150
                },
            },
        },
    })
    @ApiOkResponse({
        description: 'Operação realizada com sucesso.',
        type: CalculateResponseDto,
    })
    @ApiBadRequestResponse({
        description: 'Dados de entrada inválidos',
        type: ErrorResponseDto
    })    
    percentage(@Body() body: CalculateDto): CalculateResponseDto {
        const result = this.calculatorService.percentage(body.a, body.b);
        return { result: result };
    }


    @Post('square-root')
    @HttpCode(HttpStatus.OK)    
    @ApiBody({
        type: SquareRootDto,
        description: 'a será aplicado em uma raiz quadrada. Não pode ser negativo.',
        examples: {
            percentage: {
                summary: 'Calcular raiz quadrada',
                value: {
                    a: 9
                },
            },
        },
    })
    @ApiOkResponse({
        description: 'Operação realizada com sucesso',
        type: CalculateResponseDto
    })
    @ApiBadRequestResponse({
        description: 'Dados de entrada inválidos ou número negativo',
        type: ErrorResponseDto
    })
    squareRoot(@Body() body: SquareRootDto) {
        const result = this.calculatorService.squareRoot(body.a);
        return result;
    }

    @Get('test_parse_int_pipe/:a/:b')
    test_2(
        @Param('a', ParseIntPipe) a: number,
        @Param('b', ParseIntPipe) b: number
    ) {
        return {
            a,
            b,
            typeA: typeof a,
            typeB: typeof b,
            result: this.calculatorService.addition(a, b)
        }
    }
}