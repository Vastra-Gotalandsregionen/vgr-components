import { Component, Event, EventEmitter, Host, Prop, State, h } from '@stencil/core';
import { plus } from '../../assets/svgs.generated';

let idCount = 0;

@Component({
  tag: 'vgr-file-upload',
  scoped: true,
})
export class VgrFileUpload {
  private readonly inputId = `vgr-file-upload-${idCount++}`;
  private readonly labelId = `${this.inputId}-label`;
  private readonly buttonTextId = `${this.inputId}-button-text`;
  private readonly fileNameId = `${this.inputId}-file-name`;
  private readonly reasonId = `${this.inputId}-reason`;
  private inputEl?: HTMLInputElement;

  @Prop() label!: string;
  @Prop() buttonText = 'Välj fil';
  @Prop() name?: string;
  @Prop() accept?: string;
  @Prop() disabled = false;
  @Prop() srOnlyDisabledReason?: string;

  @State() files: File[] = [];

  @Event() vgrChange: EventEmitter<{ files: File[] }>;

  private readonly handleChange = () => {
    this.files = Array.from(this.inputEl.files ?? []);
    this.vgrChange.emit({ files: this.files });
  };

  private readonly handleClick = (event: MouseEvent) => {
    if (this.disabled) event.preventDefault();
  };

  render() {
    const hasReason = this.disabled && !!this.srOnlyDisabledReason;

    const describedBy = [this.fileNameId, hasReason ? this.reasonId : undefined].filter(Boolean).join(' ');

    const textClasses = this.disabled ? 'text-neutral-disabled' : 'text-neutral-text';

    const buttonClasses = [
      'inline-flex gap-3 items-center rounded border-2 px-4 py-2 text-base leading-6',
      'peer-focus-visible:outline-3 peer-focus-visible:outline-offset-3 peer-focus-visible:outline-primary-base-30',
      this.disabled ? 'border-neutral-disabled text-neutral-disabled cursor-not-allowed' : 'border-primary-action text-primary-action cursor-pointer peer-hover:underline',
    ].join(' ');

    return (
      <Host class="flex flex-col items-start gap-1">
        <label id={this.labelId} htmlFor={this.inputId} class={`text-base leading-6 ${textClasses}`}>
          {this.label}
        </label>
        <div class="relative flex flex-wrap items-center gap-2">
          <input
            type="file"
            class="peer sr-only"
            id={this.inputId}
            name={this.name}
            accept={this.accept}
            onChange={this.handleChange}
            onClick={this.handleClick}
            ref={el => (this.inputEl = el)}
            aria-disabled={this.disabled ? 'true' : undefined}
            aria-labelledby={`${this.labelId} ${this.buttonTextId}`}
            aria-describedby={describedBy}
          />
          <label id={this.buttonTextId} htmlFor={this.inputId} class={buttonClasses}>
            <vgr-icon icon={plus} size={4} />
            {this.buttonText}
          </label>
          <span id={this.fileNameId} class={textClasses}>
            {this.files.length ? this.files.map(file => file.name).join(', ') : 'Ingen fil vald'}
          </span>
        </div>
        {hasReason && (
          <span id={this.reasonId} class="sr-only">
            {this.srOnlyDisabledReason}
          </span>
        )}
      </Host>
    );
  }
}
