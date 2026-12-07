import { Controller, Get, Param } from "@nestjs/common";

@Controller('calculator')
export class CalculatorController {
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
}