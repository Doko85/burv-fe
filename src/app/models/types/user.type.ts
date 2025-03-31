import { Role } from "./role.type";

export type User = {
    fiscalNumber: string;
    name: string;
    surname: string;
    email: string;
    role: Role;
    matricola?: number;
}
