import { Injectable } from "@angular/core";
import { ActionCardConfig } from "@features/dashboard/shared/action-card/models/action-card-config.type";
import { DashboardData } from "@models/types/dashboard-data.type";

@Injectable()
export class DashboardAttiValidatiViewService {
    getCardsInserzioni(data: DashboardData): Array<ActionCardConfig> {
        let cards: Array<ActionCardConfig> = [
            {
                key: 'ATTI_PARTE_I_II',
                title: 'atti parte I e II',
                count: data.inserzioni?.find(i => i.key === 'ATTI_PARTE_I_II')?.count || 0,
                classes: 'bg-blue'
            },
            {
                key: 'ATTI_PARTE_III_IV',
                title: 'atti parte III e IV',
                count: data.inserzioni?.find(i => i.key === 'ATTI_PARTE_III_IV')?.count || 0,
                classes: 'bg-green'
            }
        ];
        return cards;
    }

    getCardsParteI_II(data: DashboardData): Array<ActionCardConfig> {
        const atti_I_II = data.inserzioni?.find(i => i.key === 'ATTI_PARTE_I_II');
        
        let cards: Array<ActionCardConfig> = [
            {
                key: 'ATTI_VALIDATI',
                title: 'atti validati',
                count: atti_I_II?.items.find(i => i.key === 'ATTI_VALIDATI')?.count || 0,
                classes: 'bg-blue'
            },
            {
                key: 'ATTI_ASSOCIATI',
                title: 'atti associati',
                count: atti_I_II?.items.find(i => i.key === 'ATTI_ASSOCIATI')?.count || 0,
                classes: 'bg-blue'
            }
        ];
        return cards;
    }
    
    getCardsParteIII_IV(data: DashboardData): Array<ActionCardConfig> {
        const atti_III_IV = data.inserzioni?.find(i => i.key === 'ATTI_PARTE_III_IV');
        let cards: Array<ActionCardConfig> = [
            {
                key: 'ATTI_VALIDATI',
                title: 'atti validati',
                count: atti_III_IV?.items.find(i => i.key === 'ATTI_VALIDATI')?.count || 0,
                classes: 'bg-green'
            },
            {
                key: 'ATTI_ASSOCIATI',
                title: 'atti associati',
                count: atti_III_IV?.items.find(i => i.key === 'ATTI_ASSOCIATI')?.count || 0,
                classes: 'bg-green'
            }
        ];
        return cards;
    }

}