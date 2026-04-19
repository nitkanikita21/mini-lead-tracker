import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { ValidationError } from 'class-validator';

@Catch(HttpException)
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: HttpException, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const status = exception.getStatus();
    const result = exception.getResponse();

    let message = 'Internal error';
    let errors: string[] = [];

    if (typeof result === 'object' && result !== null) {
      const obj = result as Record<string, unknown>;
      message = (obj.message as string) || message;

      if (Array.isArray(obj.message)) {
        errors = obj.message.map((m) => {
          if (typeof m === 'string') return m;
          if (typeof m === 'object' && m !== null) {
            const validationError = m as ValidationError;
            return Object.values(validationError.constraints || {}).join(', ');
          }
          return String(m);
        });
      }
    }

    // eslint-disable-next-line @typescript-eslint/no-unsafe-enum-comparison
    if (status === HttpStatus.BAD_REQUEST && errors.length > 0) {
      message = 'Validation error';
    }

    response.status(status).json({
      statusCode: status,
      message,
      ...(errors.length > 0 && { errors }),
      timestamp: new Date().toISOString(),
    });
  }
}
