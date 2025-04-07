export type MenuItem = {
    id: string;
    displayName: string;
    route?: string | null;
    code: string;
    funcCode?: string;
    children?: Array<MenuItem>;
    isActive?: boolean;
    type: number;
    tooltip?: string | null;
};
    