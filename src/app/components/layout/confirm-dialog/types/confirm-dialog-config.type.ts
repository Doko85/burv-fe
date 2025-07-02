export type ConfirmDialogConfig = {
  message: string;
  selectable?: boolean;
  selectionLabel?: string;
  confirm: (selected?: boolean) => void;
  confirmLabel?: string;
  reject?: () => void;
  rejectLabel?: string;
  showReject?: boolean;
};
