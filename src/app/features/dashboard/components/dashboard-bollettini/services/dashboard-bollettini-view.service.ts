import { Injectable, TemplateRef } from "@angular/core";
import { ActionCardConfig } from "@features/dashboard/components/action-card/models/action-card-config.type";

@Injectable()
export class DashboardBollettiniViewService {
    getCards(searchTpl: TemplateRef<unknown>, addTpl: TemplateRef<unknown>): Array<ActionCardConfig> {
        const cards: Array<ActionCardConfig> = [
            {
                title: 'bollettino in bozza',
                count: 5,
                classes: 'bg-yellow'
            },
            {
                title: 'bollettini da confermare',
                count: 3,
                classes: 'bg-blue'
            },
            {
                title: 'bollettini  da firmare',
                count: 2,
                classes: 'bg-light-blue'
            },
            {
                title: 'bollettini firmati',
                count: 45,
                classes: 'bg-green'
            },
            {
                title: 'bollettini pubblicati',
                count: 40,
                classes: 'bg-grey'
            },
            {
                title: 'cerca bollettini',
                classes: 'bg-red',
                content: searchTpl
            },
            {
                title: 'creazione e composizione',
                classes: 'bg-light-green',
                content: addTpl
            }
        ];
        return cards;
    }
}