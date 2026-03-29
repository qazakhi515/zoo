import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  public getHello(): string {
    return 'Hello Uzb';
  }

  public getDetail(): string {
    return 'Hello Uzb';
  }
}
