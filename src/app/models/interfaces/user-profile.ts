import { UserRole } from "app/models/interfaces/user-role";

export interface UserProfile {
    FiscalNumber: string;
    Name: string;
    Surname: string;
    Email: string;
    Role: UserRole;
    Matricola?: number;
}
