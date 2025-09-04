export type ConfirmDialogConfig = {
  message: string;
  selectable?: boolean;
  selectionLabel?: string;
  selectionInitialValue?: boolean;
  confirm: (selected?: boolean) => void;
  confirmLabel?: string;
  reject?: () => void;
  rejectLabel?: string;
  showReject?: boolean;
};
