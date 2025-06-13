export type ConfirmDialogConfig = {
  message: string;
  confirm: () => void;
  confirmLabel?: string;
  reject?: () => void;
  rejectLabel?: string;
};
