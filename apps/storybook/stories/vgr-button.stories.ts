import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit-html';
import {
  helpCircle,
  close,
} from '../../../packages/core/src/assets/svgs.generated';

const icons = { none: undefined, helpCircle, close };

interface VgrButtonArgs {
  variant: 'primary' | 'secondary';
  disabled: boolean;
  srOnlyDisabledReason: string;
  text: string;
  vgrAriaLabel: string;
  icon: keyof typeof icons;
}

const meta: Meta<VgrButtonArgs> = {
  title: 'Components/VgrButton',
  render: (args) => html`
    <vgr-button
      variant=${args.variant}
      ?disabled=${args.disabled}
      @vgrClick=${() => console.log('vgrClick fired')}
      text=${args.text}
      vgr-aria-label=${args.vgrAriaLabel}
      .icon=${icons[args.icon]}
    >
    </vgr-button>
  `,
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['primary', 'secondary'],
    },
    disabled: { control: { type: 'boolean' } },
    srOnlyDisabledReason: {
      control: 'text',
      description:
        'Förklaring som bara läses upp av skärmläsare. Visas bara när knappen är inaktiv.',
    },
    text: { control: { type: 'text' } },
    vgrAriaLabel: { control: { type: 'text' } },
    icon: {
      control: { type: 'select' },
      options: ['none', 'helpCircle', 'close'],
    },
  },
  args: {
    variant: 'primary',
    disabled: false,
    srOnlyDisabledReason: '',
    text: 'Klicka här',
    vgrAriaLabel: 'Klicka här för att gå vidare',
    icon: 'none',
  },
};

export default meta;
type Story = StoryObj<VgrButtonArgs>;

export const Default: Story = {};
export const Disabled: Story = {
  args: {
    disabled: true,
    srOnlyDisabledReason: 'Fyll i alla obligatoriska fält först.',
  },
};
export const WithIcon: Story = { args: { icon: 'helpCircle' } };
