import { DashboardData } from "@models/types/dashboard-data.type";

export const DASHBOARD_CONFIG: Record<string, DashboardData> = {
    dashboard_burv: {
        inserzioni: [
            {
                key: 'NON_VALIDATI',
                count: 35,
                items: [
                    {
                        key: 'ATTI_PARTE_I_II',
                        count: 15,
                        items: [
                            {
                                key: 'BOZZA',
                                count: 1,
                                items: []
                            },
                            {
                                key: 'DELIBERE_INTEGRALI_DA_VALIDARE',
                                count: 0,
                                items: []
                            },
                            {
                                key: 'DPGR_143_DA_VALIDARE',
                                count: 2,
                                items: []
                            },
                            {
                                key: 'DDR_ODR_143',
                                count: 5,
                                items: []
                            },
                            {
                                key: 'DDR_ODR_INTEGRALI_DA_VALIDARE',
                                count: 4,
                                items: []
                            },
                            {
                                key: 'DDR_ORD_OGGETTO_DA_VALIDARE',
                                count: 3,
                                items: []
                            },
                            {
                                key: 'DELIBERE_OGGETTO_DA_VALIDARE',
                                count: 0,
                                items: []
                            },
                        ]
                    },
                    {
                        key: 'ATTI_PARTE_III_IV',
                        count: 20,
                        items: [
                            {
                                key: 'BOZZA',
                                count: 5,
                                items: []
                            },
                            {
                                key: 'DA_VALIDARE',
                                count: 15,
                                items: []
                            },
                            {
                                key: 'PRESIDENTE_DA_VALIDARE',
                                count: 5,
                                items: []
                            }
                        ]
                    }
                ]
            },
            {
                key: 'VALIDATI',
                count: 75,
                items: [
                    {
                        key: 'ATTI_PARTE_I_II',
                        count: 35,
                        items: [
                            {
                                key: 'ATTI_VALIDATI',
                                count: 15,
                                items: []
                            },
                            {
                                key: 'ATTI_ASSOCIATI',
                                count: 20,
                                items: []
                            },
                        ]
                    },
                    {
                        key: 'ATTI_PARTE_III_IV',
                        count: 40,
                        items: [
                            {
                                key: 'BOZZA',
                                count: 5,
                                items: []
                            },
                            {
                                key: 'ATTI_VALIDATI',
                                count: 15,
                                items: []
                            },
                            {
                                key: 'ATTI_ASSOCIATI',
                                count: 20,
                                items: []
                            },
                        ]
                    }
                ]
            }
        ],
        bollettini: [
            {
                key: 'BOZZA',
                count: 5,
                items: []
            },
            {
                key: 'DA_CONFERMARE',
                count: 3,
                items: []
            },
            {
                key: 'DA_FIRMARE',
                count: 2,
                items: []
            },
            {
                key: 'FIRMATI',
                count: 45,
                items: []
            },
            {
                key: 'PUBBLICATI',
                count: 1,
                items: []
            },
        ]
    },
    dashboard_inserzionisti: {
        inserzioni: [
            {
                key: 'BOZZA',
                count: 5,
                items: []
            },
            {
                key: 'RIFIUTATI',
                count: 20,
                items: []
            },
            {
                key: 'INVIATI',
                count: 5,
                items: []
            }
        ]
    }
};