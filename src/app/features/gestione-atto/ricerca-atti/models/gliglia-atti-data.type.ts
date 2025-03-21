import { AttoResponse } from "@features/gestione-atto/ricerca-atti/models/atto-response";

export type GrigliaAttiDataAction = "MODIFICA" | "VALIDA" | "RIFIUTA" | "ELIMINA" | "ANTEPRIMA_PDF" | "ANTEPRIMA_HTML" | "STORICO"; 
export type GrigliaAttiData = Partial<Record<GrigliaAttiDataAction, AttoResponse>>;
