import { Injectable, TemplateRef } from "@angular/core";
import { ActionCardConfig } from "@features/dashboard/components/action-card/models/action-card-config.type";

@Injectable()
export class DashboardBollettiniViewService {
    getCards(searchTpl: TemplateRef<unknown>, addTpl: TemplateRef<unknown>): Array<ActionCardConfig> {
        const cards: Array<ActionCardConfig> = [
            {
                key: 'BOZZA',
                title: 'bollettino in bozza',
                count: 5,
                classes: 'bg-yellow'
            },
            {
                key: 'DA_CONFERMARE',
                title: 'bollettini da confermare',
                count: 3,
                classes: 'bg-blue'
            },
            {
                key: 'DA_FIRMARE',
                title: 'bollettini da firmare',
                count: 2,
                classes: 'bg-light-blue'
            },
            {
                key: 'FIRMATI',
                title: 'bollettini firmati',
                count: 45,
                classes: 'bg-green'
            },
            {
                key: 'PUBBLICATI',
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