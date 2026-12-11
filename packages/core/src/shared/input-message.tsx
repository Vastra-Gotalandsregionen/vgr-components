import { FunctionalComponent, h } from '@stencil/core';

type InputMessageType = 'help' | 'error';

interface InputMessageProps {
  type: InputMessageType;
  id: string;
}

const typeClasses: Record<InputMessageType, string> = {
  help: 'text-neutral-text-variant',
  error: 'text-status-error-text',
};

export const InputMessage: FunctionalComponent<InputMessageProps> = ({ type, id }, children) => (
  <p id={id} class={`block mt-2 leading-text-field-help-text ${typeClasses[type]}`}>
    {type === 'error' && '*'}
    {children}
  </p>
);
