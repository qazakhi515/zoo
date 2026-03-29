import { Injectable } from '@nestjs/common';

@Injectable()
export class DogService {
  modifyDetail(): string {
    throw new Error('Method not implemented.');
  }
  public getHello(): string {
    return 'Wow';
  }
  public introduce(): string {
    return 'Success';
  }
}
