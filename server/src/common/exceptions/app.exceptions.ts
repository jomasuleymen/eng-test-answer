import { HttpStatus } from '@nestjs/common';
import { ServerException } from './server.exception';

export class InvalidCredentialsException extends ServerException {
  constructor() {
    super('INVALID_CREDENTIALS', 'Неверный логин или пароль', HttpStatus.UNAUTHORIZED);
  }
}

export class RoundNotFoundException extends ServerException {
  constructor() {
    super('ROUND_NOT_FOUND', 'Раунд не найден', HttpStatus.NOT_FOUND);
  }
}

export class RoundNotActiveException extends ServerException {
  constructor() {
    super('ROUND_NOT_ACTIVE', 'Раунд не активен', HttpStatus.BAD_REQUEST);
  }
}

export class AdminOnlyException extends ServerException {
  constructor() {
    super('ADMIN_ONLY', 'Только админы могут создавать раунды', HttpStatus.FORBIDDEN);
  }
}
