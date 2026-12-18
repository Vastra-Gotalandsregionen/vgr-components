/* tslint:disable */
/* auto-generated angular directive proxies */
import { ChangeDetectionStrategy, ChangeDetectorRef, Component, ElementRef, EventEmitter, Output, NgZone } from '@angular/core';

import { ProxyCmp } from './angular-component-lib/utils';

import type { Components } from '@vastra-gotalandsregionen/components-core/components';

import { defineCustomElement as defineVgrButton } from '@vastra-gotalandsregionen/components-core/components/vgr-button.js';
import { defineCustomElement as defineVgrCheckbox } from '@vastra-gotalandsregionen/components-core/components/vgr-checkbox.js';
import { defineCustomElement as defineVgrChoiceGroup } from '@vastra-gotalandsregionen/components-core/components/vgr-choice-group.js';
import { defineCustomElement as defineVgrDropdown } from '@vastra-gotalandsregionen/components-core/components/vgr-dropdown.js';
import { defineCustomElement as defineVgrFileUpload } from '@vastra-gotalandsregionen/components-core/components/vgr-file-upload.js';
import { defineCustomElement as defineVgrHelpIconAndText } from '@vastra-gotalandsregionen/components-core/components/vgr-help-icon-and-text.js';
import { defineCustomElement as defineVgrIcon } from '@vastra-gotalandsregionen/components-core/components/vgr-icon.js';
import { defineCustomElement as defineVgrLeveledMultiselectFilter } from '@vastra-gotalandsregionen/components-core/components/vgr-leveled-multiselect-filter.js';
import { defineCustomElement as defineVgrRadioButton } from '@vastra-gotalandsregionen/components-core/components/vgr-radio-button.js';
import { defineCustomElement as defineVgrTextField } from '@vastra-gotalandsregionen/components-core/components/vgr-text-field.js';
import { defineCustomElement as defineVgrToggle } from '@vastra-gotalandsregionen/components-core/components/vgr-toggle.js';
@ProxyCmp({
  defineCustomElementFn: defineVgrButton,
  inputs: ['disabled', 'icon', 'srOnlyDisabledReason', 'text', 'type', 'variant', 'vgrAriaLabel']
})
@Component({
  selector: 'vgr-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['disabled', 'icon', 'srOnlyDisabledReason', { name: 'text', required: true }, 'type', 'variant', 'vgrAriaLabel'],
  outputs: ['vgrClick'],
})
export class VgrButton {
  protected el: HTMLVgrButtonElement;
  @Output() vgrClick = new EventEmitter<VgrButtonCustomEvent<void>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VgrButtonCustomEvent } from '@vastra-gotalandsregionen/components-core/components';

export declare interface VgrButton extends Components.VgrButton {

  vgrClick: EventEmitter<VgrButtonCustomEvent<void>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVgrCheckbox,
  inputs: ['checked', 'disabled', 'indeterminate', 'label', 'name', 'srOnlyDisabledReason', 'value']
})
@Component({
  selector: 'vgr-checkbox',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['checked', 'disabled', 'indeterminate', { name: 'label', required: true }, 'name', 'srOnlyDisabledReason', 'value'],
  outputs: ['vgrChange'],
})
export class VgrCheckbox {
  protected el: HTMLVgrCheckboxElement;
  @Output() vgrChange = new EventEmitter<VgrCheckboxCustomEvent<{ value?: string; checked: boolean }>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VgrCheckboxCustomEvent } from '@vastra-gotalandsregionen/components-core/components';

export declare interface VgrCheckbox extends Components.VgrCheckbox {

  vgrChange: EventEmitter<VgrCheckboxCustomEvent<{ value?: string; checked: boolean }>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVgrChoiceGroup,
  inputs: ['error', 'helpText', 'label', 'optional', 'required', 'type']
})
@Component({
  selector: 'vgr-choice-group',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['error', 'helpText', 'label', 'optional', 'required', { name: 'type', required: true }],
})
export class VgrChoiceGroup {
  protected el: HTMLVgrChoiceGroupElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface VgrChoiceGroup extends Components.VgrChoiceGroup {}


@ProxyCmp({
  defineCustomElementFn: defineVgrDropdown,
  inputs: ['disabled', 'error', 'helpText', 'info', 'label', 'multiple', 'optional', 'options', 'placeholder', 'required', 'srOnlyDisabledReason', 'value', 'vgrAriaLabel']
})
@Component({
  selector: 'vgr-dropdown',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['disabled', 'error', 'helpText', 'info', 'label', 'multiple', 'optional', { name: 'options', required: true }, 'placeholder', 'required', 'srOnlyDisabledReason', 'value', 'vgrAriaLabel'],
  outputs: ['vgrChange'],
})
export class VgrDropdown {
  protected el: HTMLVgrDropdownElement;
  @Output() vgrChange = new EventEmitter<VgrDropdownCustomEvent<{ value: string[] }>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VgrDropdownCustomEvent } from '@vastra-gotalandsregionen/components-core/components';

export declare interface VgrDropdown extends Components.VgrDropdown {

  vgrChange: EventEmitter<VgrDropdownCustomEvent<{ value: string[] }>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVgrFileUpload,
  inputs: ['accept', 'buttonText', 'disabled', 'label', 'multiple', 'name', 'srOnlyDisabledReason', 'vgrAriaLabel']
})
@Component({
  selector: 'vgr-file-upload',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['accept', 'buttonText', 'disabled', 'label', 'multiple', 'name', 'srOnlyDisabledReason', 'vgrAriaLabel'],
  outputs: ['vgrChange'],
})
export class VgrFileUpload {
  protected el: HTMLVgrFileUploadElement;
  @Output() vgrChange = new EventEmitter<VgrFileUploadCustomEvent<{ files: File[] }>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VgrFileUploadCustomEvent } from '@vastra-gotalandsregionen/components-core/components';

export declare interface VgrFileUpload extends Components.VgrFileUpload {

  vgrChange: EventEmitter<VgrFileUploadCustomEvent<{ files: File[] }>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVgrHelpIconAndText,
  inputs: ['info', 'vgrAriaLabel']
})
@Component({
  selector: 'vgr-help-icon-and-text',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['info', 'vgrAriaLabel'],
})
export class VgrHelpIconAndText {
  protected el: HTMLVgrHelpIconAndTextElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface VgrHelpIconAndText extends Components.VgrHelpIconAndText {}


@ProxyCmp({
  defineCustomElementFn: defineVgrIcon,
  inputs: ['icon', 'size']
})
@Component({
  selector: 'vgr-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: [{ name: 'icon', required: true }, 'size'],
})
export class VgrIcon {
  protected el: HTMLVgrIconElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface VgrIcon extends Components.VgrIcon {}


@ProxyCmp({
  defineCustomElementFn: defineVgrLeveledMultiselectFilter,
  inputs: ['initialVisible']
})
@Component({
  selector: 'vgr-leveled-multiselect-filter',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['initialVisible'],
})
export class VgrLeveledMultiselectFilter {
  protected el: HTMLVgrLeveledMultiselectFilterElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface VgrLeveledMultiselectFilter extends Components.VgrLeveledMultiselectFilter {}


@ProxyCmp({
  defineCustomElementFn: defineVgrRadioButton,
  inputs: ['checked', 'disabled', 'label', 'name', 'srOnlyDisabledReason', 'value']
})
@Component({
  selector: 'vgr-radio-button',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['checked', 'disabled', 'label', 'name', 'srOnlyDisabledReason', 'value'],
  outputs: ['vgrChange'],
})
export class VgrRadioButton {
  protected el: HTMLVgrRadioButtonElement;
  @Output() vgrChange = new EventEmitter<VgrRadioButtonCustomEvent<{ value?: string; checked: boolean }>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VgrRadioButtonCustomEvent } from '@vastra-gotalandsregionen/components-core/components';

export declare interface VgrRadioButton extends Components.VgrRadioButton {

  vgrChange: EventEmitter<VgrRadioButtonCustomEvent<{ value?: string; checked: boolean }>>;
}


@ProxyCmp({
  defineCustomElementFn: defineVgrTextField,
  inputs: ['autoComplete', 'disabled', 'error', 'helpText', 'info', 'label', 'optional', 'placeholder', 'required', 'rows', 'srOnlyDisabledReason', 'type', 'value']
})
@Component({
  selector: 'vgr-text-field',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['autoComplete', 'disabled', 'error', 'helpText', 'info', 'label', 'optional', 'placeholder', 'required', 'rows', 'srOnlyDisabledReason', 'type', 'value'],
})
export class VgrTextField {
  protected el: HTMLVgrTextFieldElement;
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


export declare interface VgrTextField extends Components.VgrTextField {}


@ProxyCmp({
  defineCustomElementFn: defineVgrToggle,
  inputs: ['checked', 'disabled', 'label', 'name', 'srOnlyDisabledReason']
})
@Component({
  selector: 'vgr-toggle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '<ng-content></ng-content>',
  // eslint-disable-next-line @angular-eslint/no-inputs-metadata-property
  inputs: ['checked', 'disabled', 'label', 'name', 'srOnlyDisabledReason'],
  outputs: ['vgrChange'],
})
export class VgrToggle {
  protected el: HTMLVgrToggleElement;
  @Output() vgrChange = new EventEmitter<VgrToggleCustomEvent<{ checked: boolean }>>();
  constructor(c: ChangeDetectorRef, r: ElementRef, protected z: NgZone) {
    c.detach();
    this.el = r.nativeElement;
  }
}


import type { VgrToggleCustomEvent } from '@vastra-gotalandsregionen/components-core/components';

export declare interface VgrToggle extends Components.VgrToggle {

  vgrChange: EventEmitter<VgrToggleCustomEvent<{ checked: boolean }>>;
}


