export interface Guest {
    id?: string; // Firestore ID
    name: string;
    confirmed: boolean;
    passes: number;
    attending?: boolean;
    comment?: string;
    extendDateToConfirm?: boolean;
}
