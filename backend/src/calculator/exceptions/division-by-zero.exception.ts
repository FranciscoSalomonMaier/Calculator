import { BadRequestException } from "@nestjs/common";

export class DivisionByZeroException extends BadRequestException {
    constructor() {
        super ('Não é possível dividir por zero');
    }
}