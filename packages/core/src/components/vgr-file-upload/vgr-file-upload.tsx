import { Component, Event, EventEmitter, Host, Prop, State, h } from '@stencil/core';
import { bin, plus } from '../../assets/svgs.generated';

let idCount = 0;
const previewTypes = new Set(['application/pdf', 'image/png', 'image/jpeg', 'image/gif', 'image/webp', 'text/plain']);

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

  @Prop() label?: string;
  @Prop() buttonText = 'Välj fil';
  @Prop() name?: string;
  @Prop() accept?: string;
  @Prop() multiple = false;
  @Prop() disabled = false;
  @Prop() srOnlyDisabledReason?: string;
  @Prop() vgrAriaLabel?: string;

  @State() files: File[] = [];

  @Event() vgrChange: EventEmitter<{ files: File[] }>;

  /**
   * Basic functions
   */

  private readonly handleChange = () => {
    const newFiles = Array.from(this.inputEl.files ?? []);
    this.files = this.multiple ? [...this.files, ...newFiles] : newFiles;
    this.vgrChange.emit({ files: this.files });
  };

  private readonly removeFile = file => {
    this.files = this.files.filter(_file => _file !== file);
  };

  private readonly handleClick = (event: MouseEvent) => {
    if (this.disabled) event.preventDefault();
  };

  /**
   * Preview
   */

  private readonly previewUrls = new Map<File, string>();

  componentDidRender() {
    this.revokePreviewUrls(this.files);
  }

  disconnectedCallback() {
    this.revokePreviewUrls([]);
  }

  private getPreviewUrl(file: File) {
    if (!previewTypes.has(file.type)) return undefined;
    if (!this.previewUrls.has(file)) this.previewUrls.set(file, URL.createObjectURL(file));
    return this.previewUrls.get(file);
  }

  // For cleanup
  private revokePreviewUrls(keep: File[]) {
    this.previewUrls.forEach((url, file) => {
      if (keep.includes(file)) return;
      URL.revokeObjectURL(url);
      this.previewUrls.delete(file);
    });
  }

  render() {
    const hasReason = this.disabled && !!this.srOnlyDisabledReason;
    const hasFiles = this.files.length > 0;

    const fileIds = hasFiles ? this.files.map((_, i) => `${this.fileNameId}-${i}`) : [this.fileNameId];
    const describedBy = [...fileIds, hasReason ? this.reasonId : undefined].filter(Boolean).join(' ');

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

    const labelledBy = this.vgrAriaLabel ? undefined : [this.label ? this.labelId : undefined, this.buttonTextId].filter(Boolean).join(' ');

    return (
      <Host class="flex flex-col items-start gap-1 font-bold">
        {this.label && (
          <span id={this.labelId} class={`text-base leading-6 text-neutral-text`}>
            {this.label}
          </span>
        )}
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
            aria-labelledby={labelledBy}
            aria-label={this.vgrAriaLabel}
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
                  <div class="py-2 px-3 rounded-l-file-upload bg-primary-action-variant">
                    {this.getPreviewUrl(file) ? (
                      <a href={this.getPreviewUrl(file)} target="_blank" rel="noopener" class="hover:underline">
                        <span id={`${this.fileNameId}-${i}`}>{file.name}</span>
                        <span class="sr-only"> (öppnas i ny flik)</span>
                      </a>
                    ) : (
                      <span id={`${this.fileNameId}-${i}`}>{file.name}</span>
                    )}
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
