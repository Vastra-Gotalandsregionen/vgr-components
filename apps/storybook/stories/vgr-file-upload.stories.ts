import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

type FileUploadArgs = {
  label: string;
  buttonText: string;
  name: string;
  accept: string;
  multiple: boolean;
  disabled: boolean;
  srOnlyDisabledReason: string;
};

const meta: Meta = {
  title: 'Components/VgrFileUpload',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Filuppladdning. <br/><br/> <a href="https://design.vgregion.se/89f13106b/p/12b6cf-filuppladdning" target="_blank">Länk till komponenten i designsystemet, zeroheight</a> ',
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
  },
  args: {
    label: 'Ladda upp dokument',
    buttonText: 'Välj filer',
    name: 'docs',
    accept: '',
    multiple: false,
    disabled: false,
    srOnlyDisabledReason: '',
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
