import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { User } from './entities/user.entity';
import { JwtPayload, UserRole, Username } from '@shared/types/jwt-payload.interface';
import { AuthResponseDto } from './dto/auth.dto';
import { InvalidCredentialsException } from '@common/exceptions/app.exceptions';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  async authenticate(username: string, password: string): Promise<AuthResponseDto> {
    const existingUser = await this.userRepository.findOneBy({ login: username });

    if (existingUser) {
      const isPasswordValid = await bcrypt.compare(password, existingUser.password_hash);
      if (!isPasswordValid) {
        throw new InvalidCredentialsException();
      }
      return this.signToken(existingUser);
    }

    const role = this.resolveRole(username);
    const passwordHash = await bcrypt.hash(password, 10);

    const newUser = this.userRepository.create({
      login: username,
      password_hash: passwordHash,
      role,
    });
    await this.userRepository.save(newUser);

    return this.signToken(newUser);
  }

  private resolveRole(username: string): UserRole {
    if (username === Username.Admin) return UserRole.Admin;
    if (username === Username.Nikita) return UserRole.Nikita;
    return UserRole.User;
  }

  private signToken(user: User): AuthResponseDto {
    const payload: JwtPayload = { sub: user.login, role: user.role };
    return { access_token: this.jwtService.sign(payload) };
  }
}
