import { TemplateRef } from "@angular/core"
import { DashboardDataItemKey } from "@models/types/dashboard-data.type";

export type ActionCardConfig = {
    key?:  DashboardDataItemKey;
    title: string;
    content?: TemplateRef<unknown>;
    count?: number;
    classes: string;
};