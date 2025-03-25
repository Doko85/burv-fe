import { Injectable, TemplateRef } from "@angular/core";
import { ActionCardConfig } from "@features/dashboard/shared/action-card/models/action-card-config.type";
import { DashboardData } from "@models/types/dashboard-data.type";

@Injectable()
export class DashboardInserzionistiViewService {
    getCardsInserzioni(data: DashboardData, searchTpl: TemplateRef<unknown>, addTpl: TemplateRef<unknown>): Array<ActionCardConfig> {
        let cards: Array<ActionCardConfig> = [
            {
                key: 'BOZZA',
                title: 'atti in bozza',
                count: data.inserzioni?.find(i => i.key === 'BOZZA')?.count || 0,
                classes: 'bg-blue'
            },
            {
                key: 'RIFIUTATI',
                title: 'atti rifiutati',
                count: data.inserzioni?.find(i => i.key === 'RIFIUTATI')?.count || 0,
                classes: 'bg-green'
            },
            {
                key: 'INVIATI',
                title: 'atti inviati',
                count: data.inserzioni?.find(i => i.key === 'INVIATI')?.count || 0,
                classes: 'bg-orange',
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