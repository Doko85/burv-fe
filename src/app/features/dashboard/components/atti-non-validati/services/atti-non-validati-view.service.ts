import { Injectable } from "@angular/core";
import { ActionCardConfig } from "@features/dashboard/shared/action-card/models/action-card-config.type";
import { DashboardData, DashboardDataItem } from "@models/types/dashboard-data.type";

@Injectable()
export class DashboardAttiNonValidatiViewService {
    getCardsInserzioni(data: DashboardDataItem): Array<ActionCardConfig> {
        let cards: Array<ActionCardConfig> = [
            {
                key: 'ATTI_PARTE_I_II',
                title: 'atti parte I e II',
                count: data.items?.find(i => i.key === 'ATTI_PARTE_I_II')?.count || 0,
                classes: 'bg-blue'
            },
            {
                key: 'ATTI_PARTE_III_IV',
                title: 'atti parte III e IV',
                count: data.items?.find(i => i.key === 'ATTI_PARTE_III_IV')?.count || 0,
                classes: 'bg-green'
            }
        ];
        return cards;
    }

    getCardsParteI_II(data: DashboardDataItem): Array<ActionCardConfig> {
        let cards: Array<ActionCardConfig> = [
            {
                key: 'BOZZA',
                title: 'atti in bozza',
                count: data?.items.find(i => i.key === 'BOZZA')?.count || 0,
                classes: 'bg-dark-blue'
            },
            {
                key: 'DELIBERE_INTEGRALI_DA_VALIDARE',
                title: 'delibere integrali da validare',
                count: data?.items.find(i => i.key === 'DELIBERE_INTEGRALI_DA_VALIDARE')?.count || 0,
                classes: 'bg-blue'
            },
            {
                key: 'DPGR_143_DA_VALIDARE',
                title: 'dpgr da 143 da validare',
                count: data?.items.find(i => i.key === 'DPGR_143_DA_VALIDARE')?.count || 0,
                classes: 'bg-blue'
            },
            {
                key: 'DDR_ODR_143',
                title: 'ddr/ord da 143',
                count: data?.items.find(i => i.key === 'DDR_ODR_143')?.count || 0,
                classes: 'bg-light-blue'
            },
            {
                key: 'DDR_ODR_INTEGRALI_DA_VALIDARE',
                title: 'ddr/ord integrali da validare',
                count: data?.items.find(i => i.key === 'DDR_ODR_INTEGRALI_DA_VALIDARE')?.count || 0,
                classes: 'bg-light-blue'
            },
            {
                key: 'DDR_ORD_OGGETTO_DA_VALIDARE',
                title: 'ddr/ord solo oggetto da validare',
                count: data?.items.find(i => i.key === 'DDR_ORD_OGGETTO_DA_VALIDARE')?.count || 0,
                classes: 'bg-light-blue'
            },
            {
                key: 'DELIBERE_OGGETTO_DA_VALIDARE',
                title: 'delibere solo oggetto da validare',
                count: data?.items.find(i => i.key === 'DELIBERE_OGGETTO_DA_VALIDARE')?.count || 0,
                classes: 'bg-blue'
            }
        ];
        return cards;
    }
    
    getCardsParteIII_IV(data: DashboardDataItem): Array<ActionCardConfig> {
        let cards: Array<ActionCardConfig> = [
            {
                key: 'BOZZA',
                title: 'atti in bozza',
                count: data?.items.find(i => i.key === 'BOZZA')?.count || 0,
                classes: 'bg-dark-green'
            },
            {
                key: 'DA_VALIDARE',
                title: 'atti da validare',
                count: data?.items.find(i => i.key === 'DA_VALIDARE')?.count || 0,
                classes: 'bg-dark-green'
            },
            {
                key: 'PRESIDENTE_DA_VALIDARE',
                title: 'avvisi del presidente',
                count: data?.items.find(i => i.key === 'PRESIDENTE_DA_VALIDARE')?.count || 0,
                classes: 'bg-dark-green'
            }
        ];
        return cards;
    }

}