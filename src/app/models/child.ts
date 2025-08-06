import { CoBuildSpaceDTO } from "./presence";

export interface Child {
    id: number;
    firstName: string;
    lastName: string;
    age: number;
    parent: Parent;
    inscription: Inscription;
    CoBuildSpaceDTO?: CoBuildSpaceDTO;
}

export interface Parent {
    id: number;
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber?: string;
}

export interface Inscription {
    id: number;
    dateInscription: string;
    dateExpiration: string;
    active: boolean;
    statusInscription : "ACTIVE" | "EXPIREE" | "SUSPENDUE" | "NON_PAYEE";

}

export interface Classroom {
    id: number;
    name: string;
    password: string;
}