import { AuthRequest } from "@/auth/interface/request.interface";
import { Injectable, NestMiddleware } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { Request, Response, NextFunction } from "express";

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  constructor(
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService
  ) {}
  use(req: AuthRequest, res: Response, next: NextFunction) {
    const token = req.headers.authorization?.split(' ')[1]
    if(!token) {
      return next()
    }
    try {
      const user = this.jwtService.verify(token!, { 
        secret: this.configService.get('JWT_SECRET')
      })
      req.user = user
    } catch(err) {
      req.user = null
    }

    next()
  }
}