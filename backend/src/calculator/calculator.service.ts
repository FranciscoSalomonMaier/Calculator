import { Injectable } from '@nestjs/common';

@Injectable()
export class CalculatorService {
    addition(a: number, b: number): number {
        return a + b;
    }

    subtraction(a:number, b:number): number {
        return a - b;
    }

    multiplication(a:number, b:number): number {
        return a * b;
    }

    division(a:number, b:number): number {
        if (b === 0) {
            throw new Error('Division by zero is not allowed.');
        }
        return a / b;
    }
}