import { FieldMessagesInput } from '../types/fields';

export const getFieldClasses = (hasError: boolean, disabled: boolean, open?: boolean): string => {
  const classes = ['text-base bg-elevation-elevation-1 border-2 rounded-text-field'];

  if (!hasError) classes.push('border-neutral-border');
  if (!disabled && !open) classes.push('hover:shadow-text-field');

  classes.push('focus-visible:outline-4');
  classes.push(hasError ? 'outline-status-error-text' : 'focus-visible:outline-primary-base');

  if (disabled) {
    classes.push('border-neutral-disabled text-neutral-text-variant cursor-not-allowed');
  } else if (hasError) {
    classes.push('border-status-error-text');
  }

  return classes.join(' ');
};

export const getFieldLabelClasses = (disabled: boolean): string =>
  `flex items-center text-base font-bold leading-text-field-label ${disabled ? 'text-neutral-text-variant' : 'text-base'}`;

export const getFieldMessages = ({ helpText, error, disabled, srOnlyDisabledReason, helperId, errorId, reasonId }: FieldMessagesInput) => {
  const showError = !!error && !disabled;
  const showHelp = !!helpText && !showError;
  const reasonDuplicatesHelp = showHelp && srOnlyDisabledReason === helpText;
  const showDisabledReason = disabled && !!srOnlyDisabledReason && !reasonDuplicatesHelp;

  const ids = [showHelp && helperId, showError && errorId, showDisabledReason && reasonId].filter(Boolean);

  return {
    showError,
    showHelp,
    showDisabledReason,
    describedBy: ids.length ? ids.join(' ') : undefined,
  };
};
