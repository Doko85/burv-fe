import { TemplateRef } from "@angular/core"
import { InserzioniType, BollettiniType } from "@models/types/dashboard-data.type";

export type ActionCardConfig = {
    key?:  InserzioniType | BollettiniType;
    title: string;
    content?: TemplateRef<unknown>;
    count?: number;
    classes: string;
};