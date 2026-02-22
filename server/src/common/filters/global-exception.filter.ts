import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';

type ErrorBody = {
  code: string;
  message: string;
};

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();

    const { status, body } = this.buildErrorBody(exception);
    response.status(status).json(body);
  }

  private buildErrorBody(exception: unknown): { status: number; body: ErrorBody } {
    if (exception instanceof HttpException) {
      const status = exception.getStatus();
      const rawResponse = exception.getResponse();

      if (this.isCodeMessageObject(rawResponse)) {
        return { status, body: rawResponse };
      }

      if (typeof rawResponse === 'string') {
        return { status, body: { code: this.httpCode(status), message: rawResponse } };
      }

      if (rawResponse && typeof rawResponse === 'object') {
        const message = this.extractMessage(rawResponse);
        return { status, body: { code: this.httpCode(status), message } };
      }

      return { status, body: { code: this.httpCode(status), message: exception.message } };
    }

    return {
      status: HttpStatus.INTERNAL_SERVER_ERROR,
      body: { code: 'INTERNAL_SERVER_ERROR', message: 'Internal server error' },
    };
  }

  private isCodeMessageObject(value: unknown): value is ErrorBody {
    return (
      !!value &&
      typeof value === 'object' &&
      'code' in value &&
      'message' in value &&
      typeof (value as Record<string, unknown>).code === 'string' &&
      typeof (value as Record<string, unknown>).message === 'string'
    );
  }

  private extractMessage(response: object): string {
    const message = (response as { message?: unknown }).message;

    if (Array.isArray(message)) {
      return message.map((item) => String(item)).join(', ');
    }

    if (typeof message === 'string') {
      return message;
    }

    return 'Unexpected error';
  }

  private httpCode(status: number): string {
    const key = HttpStatus[status];
    if (!key) {
      return 'HTTP_ERROR';
    }

    return key.toUpperCase();
  }
}
