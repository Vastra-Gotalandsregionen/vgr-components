import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { disabledExplanation } from '../src/textHelpers';

type FileUploadArgs = {
  label: string;
  buttonText: string;
  name: string;
  accept: string;
  multiple: boolean;
  disabled: boolean;
  srOnlyDisabledReason: string;
  vgrAriaLabel: string;
};

const meta: Meta = {
  title: 'Components/VgrFileUpload',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
  Filuppladdningskomponent med stöd för uppladdning av en eller flera filer.
  <br /><br />
  <a href="https://design.vgregion.se/89f13106b/p/12b6cf-filuppladdning" target="_blank">Länk till komponenten i designsystemet, zeroheight</a> 
  <br /><br />
  ${disabledExplanation}
          `,
      },
    },
  },
  argTypes: {
    label: { control: 'text' },
    buttonText: { control: 'text' },
    name: { control: 'text' },
    accept: { control: 'text' },
    multiple: { control: 'boolean' },
    disabled: { control: 'boolean' },
    srOnlyDisabledReason: { control: 'text' },
    vgrAriaLabel: { control: 'text' },
  },
  args: {
    label: 'Ladda upp dokument',
    buttonText: 'Välj filer',
    name: 'docs',
    accept: '',
    multiple: false,
    disabled: false,
    srOnlyDisabledReason: '',
    vgrAriaLabel: '',
  },
  render: (args) => html`
    <vgr-file-upload
      .label=${args.label}
      .name=${args.name || undefined}
      .buttonText=${args.buttonText || undefined}
      .accept=${args.accept || undefined}
      .multiple=${args.multiple}
      .disabled=${args.disabled}
      .srOnlyDisabledReason=${args.srOnlyDisabledReason || undefined}
      .vgrAriaLabel=${args.vgrAriaLabel || undefined}
    ></vgr-file-upload>
  `,
};

export default meta;

type Story = StoryObj<FileUploadArgs>;

export const Default: Story = {};

export const MultipleFiles: Story = {
  args: {
    multiple: true,
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    srOnlyDisabledReason: 'Du saknar behörighet att ladda upp filer',
  },
};
