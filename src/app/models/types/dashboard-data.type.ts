export type DashboardData = {
    inserzioni?: Partial<Record<InserzioniType, number>>;
    bollettini?: Record<BollettiniType,number>; 
};

type InserzioniType = 'NON_VALIDATI' | 'VALIDATI' | 'BOZZA' | 'INVIATI' | 'RIFIUTATI';
type BollettiniType = 'BOZZA' | 'DA_CONFERMARE' | 'DA_FIRMARE' | 'FIRMATI' | 'PUBBLICATI';