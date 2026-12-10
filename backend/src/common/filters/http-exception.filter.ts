import { ArgumentsHost, ExceptionFilter, HttpException } from "@nestjs/common";
import type { Request, Response } from 'express';

export class HttpExceptionFilter implements ExceptionFilter {
    catch(exception: HttpException, host: ArgumentsHost) {
        const ctx = host.switchToHttp();

        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();

        const status = exception.getStatus();
        const errorResponse = exception.getResponse();

        const message =  typeof errorResponse === 'string' ? errorResponse : 'message' in errorResponse ? errorResponse.message : exception.message;

        response.status(status).json({
            success: false,
            statusCode: status,
            message,
            timestamp: new Date().toISOString(),
            path: request.path,
        });
    }
}