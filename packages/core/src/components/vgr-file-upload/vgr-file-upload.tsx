import { Component, Event, EventEmitter, Host, Prop, State, h } from '@stencil/core';
import { bin, plus } from '../../assets/svgs.generated';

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
  @Prop() multiple = false;
  @Prop() disabled = false;
  @Prop() srOnlyDisabledReason?: string;

  @State() files: File[] = [];

  @Event() vgrChange: EventEmitter<{ files: File[] }>;

  private readonly handleChange = () => {
    this.files = Array.from(this.inputEl.files ?? []);
    this.vgrChange.emit({ files: this.files });
  };

  private readonly removeFile = file => {
    this.files = this.files.filter(_file => _file !== file);
  };

  private readonly handleClick = (event: MouseEvent) => {
    if (this.disabled) event.preventDefault();
  };

  render() {
    const hasReason = this.disabled && !!this.srOnlyDisabledReason;
    const hasFiles = this.files.length > 0;

    const fileIds = hasFiles ? this.files.map((_, i) => `${this.fileNameId}-${i}`) : [this.fileNameId];
    const describedBy = [...fileIds, hasReason ? this.reasonId : undefined].filter(Boolean).join(' ');

    const textClasses = this.disabled ? 'text-neutral-disabled' : 'text-neutral-text';
    const emptyTextClasses = this.disabled ? 'text-neutral-disabled' : 'text-neutral-text-variant';
    const listClasses = this.files.length > 1 ? 'flex-col items-start' : 'flex-row items-center';

    const uploadButtonClasses = [
      'inline-flex gap-3 items-center rounded-file-upload border-2 px-4 py-3 text-base leading-6',
      'peer-focus-visible:outline-3 peer-focus-visible:outline-primary-base-surface-focus',
      this.disabled
        ? 'border-neutral-disabled text-neutral-disabled cursor-not-allowed'
        : 'border-primary-action text-primary-action cursor-pointer hover:text-neutral-text hover:border-neutral-text',
    ].join(' ');

    const removeButtonClasses =
      'cursor-pointer rounded-r-file-upload py-2 px-3 flex items-center justify-center bg-primary-action-variant hover:bg-neutral-text hover:text-neutral-text-inverted focus:outline-4 focus:outline-primary-base-surface-focus';

    return (
      <Host class="flex flex-col items-start gap-1 font-bold">
        <span id={this.labelId} class={`text-base leading-6 ${textClasses}`}>
          {this.label}
        </span>
        <div class={`relative flex flex-wrap gap-2 ${listClasses}`}>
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
            multiple={this.multiple ?? undefined}
          />
          <label id={this.buttonTextId} htmlFor={this.inputId} class={uploadButtonClasses}>
            <vgr-icon icon={plus} size={4} />
            {this.buttonText}
          </label>
          {hasFiles ? (
            <ul class={`flex gap-2 ${listClasses}`}>
              {this.files.map((file, i) => (
                <li class="text-primary-action flex" key={`${this.fileNameId}-${i}`}>
                  <div id={`${this.fileNameId}-${i}`} class="py-2 px-3 rounded-l-file-upload bg-primary-action-variant">
                    {file.name}
                  </div>
                  <button
                    type="button"
                    class={removeButtonClasses}
                    aria-label={`Ta bort fil med namn ${file.name}`}
                    aria-disabled={this.disabled ? 'true' : undefined}
                    onClick={() => {
                      if (this.disabled) return;
                      this.removeFile(file);
                      this.inputEl?.focus();
                    }}
                  >
                    <vgr-icon icon={bin} size={6} />
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <span id={this.fileNameId} class={`font-normal ${emptyTextClasses}`}>
              Ingen fil vald
            </span>
          )}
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
