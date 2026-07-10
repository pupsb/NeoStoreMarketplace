import { ICurrentUser } from './current-user.interface';

export interface IRequestContext {
  readonly requestId: string;
  readonly timestamp: string;
  readonly user?: ICurrentUser;
}
