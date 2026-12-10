import { BadRequestException } from "@nestjs/common";

export class NegativaSquareRootException extends BadRequestException {
    constructor() {
        super('Não é possível realizar raiz quadrada com número negativo');
    }
}