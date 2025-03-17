export interface Notif {
    id: number;
    message: string;
    type: 'success' | 'info' | 'warning' | 'danger';
}
