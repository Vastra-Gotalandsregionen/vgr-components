import { Component, Host, Prop, h } from '@stencil/core';
import { InputMessage } from '../../shared/input-message';

let idCount = 0;

@Component({
  tag: 'vgr-choice-group',
  scoped: true,
})
export class VgrChoiceGroup {
  private readonly groupId = `vgr-choice-group-${idCount++}`;

  @Prop() type!: 'radio' | 'checkbox';
  @Prop() label?: string;
  @Prop() helpText?: string;
  @Prop() error?: string;
  @Prop() required: boolean = false;
  @Prop() optional: boolean = false;

  render() {
    const helperId = `${this.groupId}-helper`;
    const errorId = `${this.groupId}-error`;
    const labelId = `${this.groupId}-label`;

    const showHelp = !!this.helpText && !this.error;
    const showError = !!this.error;

    const describedByIds = [showHelp && helperId, showError && errorId].filter(Boolean);
    const describedBy = describedByIds.length ? describedByIds.join(' ') : undefined;

    const isRadio = this.type === 'radio';

    const containerClasses = this.error ? 'w-fit border-3 border-status-error-text rounded-checkbox-bg p-6 pr-12' : '';

    return (
      <Host>
        <fieldset
          role={isRadio ? 'radiogroup' : 'group'}
          class="block m-0 min-w-0 border-0 p-0 text-neutral-text"
          aria-required={isRadio && this.required ? 'true' : undefined}
          aria-invalid={this.error ? 'true' : undefined}
          aria-labelledby={this.label ? labelId : undefined}
          aria-describedby={describedBy}
        >
          <div class={containerClasses}>
            {this.label && (
              <div id={labelId} class="flex items-center p-0 mb-3 text-base font-bold leading-text-field-label">
                {this.label}
                {this.required && <span class="text-status-error-text block ml-1">*</span>}
                {this.optional && <span class="text-neutral-text-variant block ml-2 font-normal">(frivillig)</span>}
              </div>
            )}
            <div class="flex flex-col gap-y-3">
              <slot></slot>
            </div>
          </div>
          {showHelp && (
            <InputMessage type="help" id={helperId}>
              {this.helpText}
            </InputMessage>
          )}
          {showError && (
            <InputMessage type="error" id={errorId}>
              {this.error}
            </InputMessage>
          )}
        </fieldset>
      </Host>
    );
  }
}
