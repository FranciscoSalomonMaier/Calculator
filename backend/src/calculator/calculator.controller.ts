import { Body, Controller, Get, HttpCode, HttpStatus, Param, Post } from "@nestjs/common";
import { CalculatorService } from "./calculator.service.js";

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
    test(@Param('id') id:number) {
        return {
            value: id,
            type: typeof id
        }
    }

    @Post('addition')
    @HttpCode(HttpStatus.OK)
    addition(@Body() body: { a: number, b: number}) {
        const result = this.calculatorService.addition(body.a, body.b);
        return { result: result }; 
    }

    @Post('subtraction')
    @HttpCode(HttpStatus.OK)
    subtraction(@Body() body: { a:number, b:number}) {
        const result = this.calculatorService.subtraction(body.a, body.b);
        return { result: result };
    }

    @Post('multiplication')
    @HttpCode(HttpStatus.OK)
    multiplication(@Body() body: { a:number, b:number}) {
        const result = this.calculatorService.multiplication(body.a, body.b);
        return { result: result };
    }

    @Post('division')
    @HttpCode(HttpStatus.OK)
    division(@Body() body: { a:number, b:number}) {
        const result = this.calculatorService.division(body.a, body.b);
        return { result: result };
    }
}