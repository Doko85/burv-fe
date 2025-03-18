import { Injectable, TemplateRef } from "@angular/core";
import { ActionCardConfig } from "@features/dashboard/components/action-card/models/action-card-config.type";

@Injectable()
export class DashboardInserzioniViewService {
    getCards(searchTpl: TemplateRef<unknown>, addTpl: TemplateRef<unknown>): Array<ActionCardConfig> {
        const cards: Array<ActionCardConfig> = [
            {
                key: 'BOZZA',
                title: 'atti in bozza',
                count: 5,
                classes: 'bg-blue'
            },
            {
                key: 'RIFIUTATI',
                title: 'atti rifiutati',
                count: 20,
                classes: 'bg-green'
            },
            {
                key: 'INVIATI',
                title: 'atti inviati',
                count: 5,
                classes: 'bg-orange'
            },
            {
                title: 'cerca atto',
                classes: 'bg-red',
                content: searchTpl
            },
            {
                title: 'inserimento atto',
                classes: 'bg-light-green',
                content: addTpl
            }
        ];
        return cards;
    }
}