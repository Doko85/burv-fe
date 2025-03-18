import { Injectable, TemplateRef } from "@angular/core";
import { ActionCardConfig } from "@features/dashboard/components/action-card/models/action-card-config.type";
import { DashboardMode } from "@features/dashboard/models/dashboard-mode.type";

@Injectable()
export class DashboardInserzioniViewService {
    getCards(mode: DashboardMode, searchTpl: TemplateRef<unknown>, addTpl: TemplateRef<unknown>): Array<ActionCardConfig> {
        let cards: Array<ActionCardConfig> = [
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

        if (mode === "Dashboard") {
            cards = [
                {
                    key: 'NON_VALIDATI',
                    title: 'atti non validati',
                    count: 5,
                    classes: 'bg-blue'
                },
                {
                    key: 'VALIDATI',
                    title: 'atti validati',
                    count: 20,
                    classes: 'bg-green'
                },
                ...cards
            ]
        }
        
        if (mode === 'GestioneInserzioni') {
            cards = [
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
                ...cards
            ];
        }
        return cards;
    }
}