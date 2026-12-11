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
  private readonly fileNameId = `${this.inputId}-file-name`;
  private readonly reasonId = `${this.inputId}-reason`;
  private inputEl?: HTMLInputElement;
  private buttonEl?: HTMLElement;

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
    this.updateFiles(this.multiple ? [...this.files, ...newFiles] : newFiles);
  };

  private readonly removeFile = (file: File) => {
    this.updateFiles(this.files.filter(_file => _file !== file));
    this.buttonEl?.querySelector('button')?.focus();
  };

  private updateFiles(files: File[]) {
    const data = new DataTransfer();
    files.forEach(file => data.items.add(file));
    this.inputEl.files = data.files;
    this.files = files;
    this.vgrChange.emit({ files });
  }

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

    const emptyTextClasses = this.disabled ? 'text-neutral-disabled' : 'text-neutral-text-variant';
    const listClasses = this.files.length > 1 ? 'flex-col items-start' : 'flex-row items-center';

    const removeButtonClasses =
      'cursor-pointer rounded-r-file-upload py-2 px-3 flex items-center justify-center bg-primary-action-variant hover:bg-neutral-text hover:text-neutral-text-inverted focus:outline-4 focus:outline-primary-base-surface-focus';

    const buttonLabel = this.vgrAriaLabel ?? (this.label ? `${this.buttonText}, ${this.label}` : undefined);

    const count = this.files.length;
    const statusText = count === 0 ? 'Ingen fil vald' : count === 1 ? `1 fil vald: ${this.files[0].name}` : `${count} filer valda`;

    return (
      <Host class="flex flex-col items-start gap-1 font-bold">
        {this.label && (
          <span id={this.labelId} class={`text-base leading-6 text-neutral-text`}>
            {this.label}
          </span>
        )}
        <div class={`relative flex flex-wrap gap-2 ${listClasses}`}>
          <input type="file" hidden name={this.name} accept={this.accept} multiple={this.multiple} onChange={this.handleChange} ref={el => (this.inputEl = el)} />
          <vgr-button
            ref={el => (this.buttonEl = el)}
            variant="secondary"
            icon={plus}
            text={this.buttonText}
            disabled={this.disabled}
            srOnlyDisabledReason={this.srOnlyDisabledReason}
            vgrAriaLabel={buttonLabel}
            onVgrClick={() => !this.disabled && this.inputEl?.click()}
          />
          <span key="status" role="status" class={hasFiles ? 'sr-only' : `font-normal ${emptyTextClasses}`}>
            {statusText}
          </span>
          {hasFiles && (
            <ul class={`flex gap-2 ${listClasses}`}>
              {this.files.map((file, i) => (
                <li class="text-primary-action flex" key={`${this.fileNameId}-${i}`}>
                  <div class="py-2 px-3 rounded-l-file-upload bg-primary-action-variant">
                    {this.getPreviewUrl(file) ? (
                      <a href={this.getPreviewUrl(file)} target="_blank" rel="noopener" class="hover:underline">
                        <span>{file.name}</span>
                        <span class="sr-only"> (öppnas i ny flik)</span>
                      </a>
                    ) : (
                      <span>{file.name}</span>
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
