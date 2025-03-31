import { ButtonMenuType } from "../enums/buttonMenuTypeEnum";

export type MenuElement = {
    id: string;
    displayName: string;
    route?: string;
    code: string;
    funcCode?: string;
    childrens?: MenuElement[];
    isActive?: boolean;
    type: ButtonMenuType;
    tooltip?: string;
}