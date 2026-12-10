import { BadRequestException, Injectable } from '@nestjs/common';
import { DivisionByZeroException } from './exceptions/division-by-zero.exception.js';
import { NegativaSquareRootException } from './exceptions/negative-square-root-exception.js';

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
            throw new DivisionByZeroException();
        }
        return a / b;
    }

    percentage(a:number, b:number): number {
        return (a / 100) * b;
    }

    squareRoot(a:number) {
        if (a < 0) {
            throw new NegativaSquareRootException();
        }
        return Math.sqrt(a);
    }
}