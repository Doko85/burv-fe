export type RoleType = 'NEW_SUPERUSER' | 'NEW_AMMINISTRATORE' | 'NEW_FIRMA' | 'NEW_INSERZIONISTA';

export type Role = {
    description?: string;
    code: RoleType;
    functionalities: Array<string>;
    defaultPage?: string;
}