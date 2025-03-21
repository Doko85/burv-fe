import { Injectable, TemplateRef } from "@angular/core";
import { ActionCardConfig } from "@features/dashboard/shared/action-card/models/action-card-config.type";
import { DashboardData } from "@models/types/dashboard-data.type";

@Injectable()
export class DashboardBurvViewService {
    getCardsInserzioni(data: DashboardData, searchTpl: TemplateRef<unknown>, addTpl: TemplateRef<unknown>): Array<ActionCardConfig> {
        let cards: Array<ActionCardConfig> = [
            {
                key: 'NON_VALIDATI',
                title: 'atti non validati',
                count: data.inserzioni?.find(i => i.key === 'NON_VALIDATI')?.count || 0,
                classes: 'bg-blue'
            },
            {
                key: 'VALIDATI',
                title: 'atti validati',
                count: data.inserzioni?.find(i => i.key === 'VALIDATI')?.count || 0,
                classes: 'bg-green'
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

        // if (mode === "Dashboard") {
        //     cards = [
        //         ...cards
        //     ]
        // }
        
        // if (mode === 'GestioneInserzioni') {
        //     cards = [
        //         {
        //             key: 'BOZZA',
        //             title: 'atti in bozza',
        //             count: 5,
        //             classes: 'bg-blue'
        //         },
        //         {
        //             key: 'RIFIUTATI',
        //             title: 'atti rifiutati',
        //             count: 20,
        //             classes: 'bg-green'
        //         },
        //         {
        //             key: 'INVIATI',
        //             title: 'atti inviati',
        //             count: 5,
        //             classes: 'bg-orange'
        //         },
        //         ...cards
        //     ];
        // }
        return cards;
    }
    
    getCardsBollettini(data: DashboardData, searchTpl: TemplateRef<unknown>, addTpl: TemplateRef<unknown>): Array<ActionCardConfig> {
        let cards: Array<ActionCardConfig> = [
            {
                key: 'BOZZA',
                title: 'bollettini in bozza',
                count: data.bollettini?.find(i => i.key === 'BOZZA')?.count || 0,
                classes: 'bg-yellow'
            },
            {
                key: 'DA_CONFERMARE',
                title: 'bollettini da confermare',
                count: data.bollettini?.find(i => i.key === 'DA_CONFERMARE')?.count || 0,
                classes: 'bg-blue'
            },
            {
                key: 'DA_FIRMARE',
                title: 'bollettini da firmare',
                count: data.bollettini?.find(i => i.key === 'DA_FIRMARE')?.count || 0,
                classes: 'bg-light-blue'
            },
            {
                key: 'FIRMATI',
                title: 'bollettini firmati',
                count: data.bollettini?.find(i => i.key === 'FIRMATI')?.count || 0,
                classes: 'bg-green'
            },
            {
                key: 'PUBBLICATI',
                title: 'bollettini pubblicati',
                count: data.bollettini?.find(i => i.key === 'PUBBLICATI')?.count || 0,
                classes: 'bg-grey'
            },
            {
                title: 'cerca bollettino',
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