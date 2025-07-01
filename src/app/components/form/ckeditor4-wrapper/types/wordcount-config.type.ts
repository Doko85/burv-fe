export type WordCountConfig = {
  // Whether or not you Show Remaining Count (if Maximum Word/Char/Paragraphs Count is set)
  showRemaining: boolean;

  // Whether or not you want to show the Paragraphs Count
  showParagraphs: boolean;

  // Whether or not you want to show the Word Count
  showWordCount: boolean;

  // Whether or not you want to show the Char Count
  showCharCount: boolean;

  // Whether or not you want to Count Bytes as Characters (needed for Multibyte languages such as Korean and Chinese)
  countBytesAsChars: boolean;

  // Whether or not you want to count Spaces as Chars
  countSpacesAsChars: boolean;

  // Whether or not to include Html chars in the Char Count
  countHTML: boolean;

  // Whether or not to include Line Breaks in the Char Count
  countLineBreaks: boolean;

  // Whether or not to prevent entering new Content when limit is reached.
  hardLimit: boolean;

  // Whether or not to to Warn only When limit is reached. Otherwise content above the limit will be deleted on paste or entering
  warnOnLimitOnly: boolean;

  // Maximum allowed Word Count, -1 is default for unlimited
  maxWordCount: number;

  // Maximum allowed Char Count, -1 is default for unlimited
  maxCharCount: number;

  // Maximum allowed Paragraphs Count, -1 is default for unlimited
  maxParagraphs: number;

  // How long to show the 'paste' warning, 0 is default for not auto-closing the notification
  pasteWarningDuration: number;
};
