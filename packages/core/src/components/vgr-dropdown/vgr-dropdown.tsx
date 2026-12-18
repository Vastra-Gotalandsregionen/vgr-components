import { Component, Element, Event, EventEmitter, Host, Prop, State, h } from '@stencil/core';
import { VgrInfoContent } from '../../types/vgr-info-content';
import { VgrDropdownOption } from '../../types/vgr-dropdown-option';
import { InputMessage } from '../../shared/input-message';
import { getFieldClasses, getFieldLabelClasses, getFieldMessages } from '../../shared/field-helpers';
import { chevronDown, close } from '../../assets/svgs.generated';

let idCount = 0;

@Component({
  tag: 'vgr-dropdown',
  scoped: true,
})
export class VgrDropdown {
  private readonly baseId = `vgr-dropdown-${idCount++}`;
  private readonly triggerId = `${this.baseId}-trigger`;
  private readonly labelId = `${this.baseId}-label`;
  private readonly listId = `${this.baseId}-list`;
  private readonly helperId = `${this.baseId}-helper`;
  private readonly errorId = `${this.baseId}-error`;
  private readonly reasonId = `${this.baseId}-reason`;

  private optionId(index: number) {
    return `${this.baseId}-option-${index}`;
  }

  private triggerEl?: HTMLElement;
  private scrollToShowActive = false;
  private typeBuffer = '';
  private typeTimer?: number;

  @Element() el!: HTMLElement;

  @Prop() options!: VgrDropdownOption[];
  @Prop({ mutable: true }) value: string[] = [];
  @Prop() multiple: boolean = false;
  @Prop() disabled: boolean = false;
  @Prop() srOnlyDisabledReason?: string;
  @Prop() required: boolean = false;
  @Prop() optional: boolean = false;
  @Prop() info?: VgrInfoContent;
  @Prop() helpText?: string;
  @Prop() placeholder?: string;
  @Prop() label?: string;
  @Prop() error?: string;
  @Prop() vgrAriaLabel?: string;

  @Event() vgrChange: EventEmitter<{ value: string[] }>;

  @State() isOpen = false;
  @State() activeIndex = -1;
  @State() liveMessage = '';

  /**
   * Lifecycle
   */
  componentDidRender() {
    // Scroll to show active if necessary
    if (this.scrollToShowActive && this.isOpen && this.activeIndex >= 0) {
      this.el.querySelector(`#${this.optionId(this.activeIndex)}`)?.scrollIntoView({ block: 'nearest' });
    }
    this.scrollToShowActive = false;
  }
  // Cleanup timer
  disconnectedCallback() {
    window.clearTimeout(this.typeTimer);
  }

  /**
   * Items and values
   */

  private get items(): VgrDropdownOption[] {
    return this.options ?? [];
  }

  private get selectedValues(): string[] {
    return this.value ?? [];
  }

  private firstEnabled() {
    return this.items.findIndex(option => !option.disabled);
  }

  private lastEnabled() {
    for (let i = this.items.length - 1; i >= 0; i--) {
      if (!this.items[i].disabled) return i;
    }
    return -1;
  }

  private nextEnabled(from: number, step: 1 | -1) {
    const count = this.items.length;
    for (let n = 1; n <= count; n++) {
      const i = (((from + step * n) % count) + count) % count;
      if (!this.items[i].disabled) return i;
    }
    return from;
  }

  /**
   * Texts
   */

  // Display text, shown on trigger button
  private get displayText() {
    return this.items
      .filter(option => this.selectedValues.includes(option.value))
      .map(option => option.label)
      .join(', ');
  }

  // Nr of selected text
  private countText(count: number) {
    if (count === 0) return 'Inga valda';
    if (count === 1) return '1 vald';
    return `${count} valda`;
  }

  /**
   * Actions
   */
  private moveTo(index: number) {
    if (index < 0) return;
    this.activeIndex = index;
    this.scrollToShowActive = true;
  }

  private openList(where: 'selected' | 'first' | 'last') {
    if (this.disabled || this.items.length === 0) return;
    const selectedIndex = this.items.findIndex(option => !option.disabled && this.selectedValues.includes(option.value));
    if (where === 'first') this.activeIndex = this.firstEnabled();
    else if (where === 'last') this.activeIndex = this.lastEnabled();
    else this.activeIndex = selectedIndex >= 0 ? selectedIndex : this.firstEnabled();
    this.scrollToShowActive = true;
    this.isOpen = true;
  }

  private closeList() {
    this.isOpen = false;
    this.activeIndex = -1;
  }

  private commit(next: string[], message: string) {
    this.value = next;
    this.liveMessage = message;
    this.vgrChange.emit({ value: next });
  }

  private chooseOption(index: number) {
    const option = this.items[index];
    if (!option || option.disabled) return;

    if (this.multiple) {
      const isSelected = this.selectedValues.includes(option.value);
      const next = isSelected ? this.selectedValues.filter(v => v !== option.value) : [...this.selectedValues, option.value];
      this.commit(next, `${option.label} ${isSelected ? 'borttagen' : 'vald'}. ${this.countText(next.length)}.`);
      return;
    }

    const alreadySelected = this.selectedValues.length === 1 && this.selectedValues[0] === option.value;
    if (!alreadySelected) this.commit([option.value], `${option.label} vald.`);
    this.closeList();
    this.triggerEl?.focus();
  }

  private typeAhead(char: string) {
    window.clearTimeout(this.typeTimer);
    this.typeBuffer += char.toLowerCase();
    this.typeTimer = window.setTimeout(() => {
      this.typeBuffer = '';
    }, 600);

    const count = this.items.length;
    const offset = this.typeBuffer.length === 1 ? 1 : 0;
    for (let step = 0; step < count; step++) {
      const index = (Math.max(this.activeIndex, 0) + offset + step) % count;
      const option = this.items[index];
      if (!option.disabled && option.label.toLowerCase().startsWith(this.typeBuffer)) {
        this.moveTo(index);
        return;
      }
    }
  }

  private isPrintable(e: KeyboardEvent) {
    return e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey;
  }

  /**
   * Event listening functions
   */
  private readonly handleTriggerClick = () => {
    if (this.disabled) return;
    this.triggerEl?.focus();
    if (this.isOpen) this.closeList();
    else this.openList('selected');
  };

  private readonly handleTriggerKeyDown = (e: KeyboardEvent) => {
    if (this.disabled) {
      if (e.key === 'Enter' || e.key === ' ') e.preventDefault();
      return;
    }

    if (!this.isOpen) {
      switch (e.key) {
        case 'ArrowDown':
        case 'ArrowUp':
        case 'Enter':
        case ' ':
          e.preventDefault();
          this.openList('selected');
          return;
        case 'Home':
          e.preventDefault();
          this.openList('first');
          return;
        case 'End':
          e.preventDefault();
          this.openList('last');
          return;
      }
      if (this.isPrintable(e)) {
        e.preventDefault();
        this.openList('selected');
        this.typeAhead(e.key);
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        this.moveTo(this.nextEnabled(this.activeIndex, 1));
        return;
      case 'ArrowUp':
        e.preventDefault();
        this.moveTo(this.nextEnabled(this.activeIndex, -1));
        return;
      case 'Home':
        e.preventDefault();
        this.moveTo(this.firstEnabled());
        return;
      case 'End':
        e.preventDefault();
        this.moveTo(this.lastEnabled());
        return;
      case 'Enter':
      case ' ':
        e.preventDefault();
        this.chooseOption(this.activeIndex);
        return;
      case 'Escape':
        e.preventDefault();
        e.stopPropagation();
        this.closeList();
        return;
    }
    if (this.isPrintable(e)) {
      e.preventDefault();
      this.typeAhead(e.key);
    }
  };

  // Clear selected items, click
  private readonly handleClear = () => {
    this.triggerEl?.focus();
    this.commit([], 'Alla val rensade.');
  };

  // Clear selected items, keydown
  private readonly handleClearKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      this.closeList();
      this.triggerEl?.focus();
    }
  };

  private readonly handleLabelClick = () => {
    this.triggerEl?.focus();
  };

  private readonly handleFocusOut = (e: FocusEvent) => {
    const next = e.relatedTarget as Node | null;
    const container = e.currentTarget as HTMLElement;
    if (this.isOpen && (!next || !container.contains(next))) this.closeList();
  };

  private readonly keepFocus = (e: MouseEvent) => {
    e.preventDefault();
  };

  /**
   * Render
   */
  render() {
    const hasValue = this.selectedValues.length > 0;
    const showClear = this.isOpen && hasValue && !this.disabled;

    const { showError, showHelp, showDisabledReason, describedBy } = getFieldMessages({
      helpText: this.helpText,
      error: this.error,
      disabled: this.disabled,
      srOnlyDisabledReason: this.srOnlyDisabledReason,
      helperId: this.helperId,
      errorId: this.errorId,
      reasonId: this.reasonId,
    });

    const activeId = this.isOpen && this.activeIndex >= 0 ? this.optionId(this.activeIndex) : undefined;
    const labelledBy = this.label ? this.labelId : undefined;
    const ariaLabel = this.label ? undefined : this.vgrAriaLabel;

    const triggerClasses = [getFieldClasses(!!this.error, this.disabled, this.isOpen), 'flex items-center gap-2 pl-3 pr-3 py-2.5'].join(' ');

    return (
      <Host>
        <div class="block text-neutral-text">
          <div class="mb-2">
            {this.label && (
              <div class="flex items-center">
                <span id={this.labelId} class={getFieldLabelClasses(this.disabled)} onClick={this.handleLabelClick}>
                  {this.label}
                  {this.required && (
                    <span aria-hidden="true" class="text-status-error-text block ml-1">
                      *
                    </span>
                  )}
                  {this.optional && <span class="text-neutral-text-variant block ml-2 font-normal">(frivillig)</span>}
                </span>
                {this.info && <vgr-help-icon-and-text info={this.info} vgrAriaLabel={`Instruktioner för alternativlista ${this.label}`} />}
              </div>
            )}
          </div>

          <div class="relative" onFocusout={this.handleFocusOut}>
            <div
              id={this.triggerId}
              ref={el => (this.triggerEl = el)}
              role="combobox"
              tabIndex={0}
              aria-haspopup="listbox"
              aria-expanded={this.isOpen ? 'true' : 'false'}
              aria-controls={this.isOpen ? this.listId : undefined}
              aria-activedescendant={activeId}
              aria-labelledby={labelledBy}
              aria-label={ariaLabel}
              aria-describedby={describedBy}
              aria-required={this.required ? 'true' : undefined}
              aria-invalid={showError ? 'true' : undefined}
              aria-disabled={this.disabled ? 'true' : undefined}
              class={triggerClasses}
              onClick={this.handleTriggerClick}
              onKeyDown={this.handleTriggerKeyDown}
            >
              <span class={`min-w-0 flex-1 truncate ${hasValue ? '' : 'text-neutral-text-variant'} ${showClear ? 'mr-8' : ''}`}>
                {hasValue ? this.displayText : (this.placeholder ?? 'Ingen vald')}
              </span>
              <vgr-icon icon={chevronDown} size="3" class={`shrink-0 ${this.isOpen ? 'rotate-180' : ''}`}></vgr-icon>
            </div>

            {showClear && (
              <button
                type="button"
                aria-label="Rensa val"
                class=" absolute right-10 top-1/2 -translate-y-1/2 flex size-5.5 items-center justify-center rounded-full text-base cursor-pointer bg-primary-action-variant hover:bg-primary-action text-primary-action hover:text-primary-action-variant focus-visible:outline-4 focus-visible:outline-primary-base"
                onMouseDown={this.keepFocus}
                onClick={this.handleClear}
                onKeyDown={this.handleClearKeyDown}
              >
                <vgr-icon size="4" class="" icon={close}></vgr-icon>
              </button>
            )}

            {this.isOpen && (
              <ul
                id={this.listId}
                role="listbox"
                aria-labelledby={labelledBy}
                aria-label={ariaLabel}
                aria-multiselectable={this.multiple ? 'true' : undefined}
                class="absolute left-0 right-0 top-full z-1 mt-1 max-h-60 overflow-auto bg-elevation-elevation-1 border-2 border-neutral-border rounded-text-field py-1"
                onMouseDown={this.keepFocus}
              >
                {this.items.map((option, i) => {
                  const selected = this.selectedValues.includes(option.value);
                  const active = i === this.activeIndex;
                  const optionClasses = [
                    'flex items-center gap-2 px-3 py-2 text-base hover:font-bold',
                    option.disabled ? 'text-neutral-disabled cursor-not-allowed' : 'text-neutral-text cursor-pointer',
                    active ? 'bg-primary-base-surface-minimal' : '',
                    selected ? 'font-bold' : 'font-normal',
                  ].join(' ');

                  return (
                    <li
                      id={this.optionId(i)}
                      role="option"
                      aria-selected={selected ? 'true' : 'false'}
                      aria-disabled={option.disabled ? 'true' : undefined}
                      aria-label={this.multiple ? option.label : undefined}
                      class={`peer ${optionClasses}`}
                      onMouseMove={() => {
                        if (!option.disabled && this.activeIndex !== i) this.activeIndex = i;
                      }}
                      onClick={() => this.chooseOption(i)}
                    >
                      {this.multiple && (
                        <span {...{ inert: true }} aria-hidden="true" class="pointer-events-none block w-full">
                          <vgr-checkbox label={option.label} checked={selected} disabled={option.disabled}></vgr-checkbox>
                        </span>
                      )}
                      {!this.multiple && <span>{option.label}</span>}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          {showHelp && (
            <InputMessage type="help" id={this.helperId}>
              {this.helpText}
            </InputMessage>
          )}
          {showError && (
            <InputMessage type="error" id={this.errorId}>
              {this.error}
            </InputMessage>
          )}
          {showDisabledReason && (
            <span id={this.reasonId} class="sr-only">
              {this.srOnlyDisabledReason}
            </span>
          )}

          <div role="status" class="sr-only">
            {this.liveMessage}
          </div>
        </div>
      </Host>
    );
  }
}
