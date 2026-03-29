import { Injectable } from '@nestjs/common';
import { publicDecrypt } from 'crypto';

@Injectable()
export class CatService {
  public getHello(): string {
    return 'myeaww';
  }
  public introduce(): string {
    return 'My name is Tom';
  }
}
