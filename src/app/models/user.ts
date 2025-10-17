import { Role } from './role.enum';


export interface Module {
  id: number;
  title: string;
  jour: string;
}

export interface CoBuildSpace {
  spaceId: number;
  name: string;
}

export interface User {
  id?: number;
  firstName: string;
  lastName: string;
  username?: string;
  email?: string;
  phone?: string;
  password?: string;
  role: Role;
  active: boolean;
  isVerified?: boolean;
  registrationDate?: string;
  expirationDate?: string;
  fullName?: string;
  coBuildSpaceName?: string;  
}
