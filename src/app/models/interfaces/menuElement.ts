import { ButtonMenuType } from "../enums/buttonMenuTypeEnum";

export interface MenuElement{
    id: string;
    displayName: string;
    route?: string | null;
    code: string;
    funcCode?: string;
    childrens?: Array<MenuElement>;
    isActive?: boolean;
    type: ButtonMenuType;
    tooltip?: string | null;
}