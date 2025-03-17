import { TemplateRef } from "@angular/core"

export type ActionCardConfig = {
    title: string;
    content?: TemplateRef<unknown>;
    count?: number;
    classes: string;
};