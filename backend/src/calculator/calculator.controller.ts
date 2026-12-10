import { Body, Controller, Get, HttpCode, HttpStatus, Param, ParseIntPipe, Post } from "@nestjs/common";
import { CalculatorService } from "./calculator.service.js";
import { CalculateDto } from "./dto/calculate.dto.js";
import { SquareRootDto } from "./dto/square-root.dto.js";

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
    addition(@Body() body: CalculateDto) {
        const result = this.calculatorService.addition(body.a, body.b);
        return { result: result }; 
    }

    @Post('subtraction')
    @HttpCode(HttpStatus.OK)
    subtraction(@Body() body: CalculateDto) {
        const result = this.calculatorService.subtraction(body.a, body.b);
        return { result: result };
    }

    @Post('multiplication')
    @HttpCode(HttpStatus.OK)
    multiplication(@Body() body: CalculateDto) {
        const result = this.calculatorService.multiplication(body.a, body.b);
        return { result: result };
    }

    @Post('division')
    @HttpCode(HttpStatus.OK)
    division(@Body() body: CalculateDto) {
        const result = this.calculatorService.division(body.a, body.b);
        return { result: result };
    }

    @Post('percentage')
    @HttpCode(HttpStatus.OK)
    percentage(@Body() body: CalculateDto) {
        const result = this.calculatorService.percentage(body.a, body.b);
        return { result: result };
    }

    @Post('square-root')
    @HttpCode(HttpStatus.OK)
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