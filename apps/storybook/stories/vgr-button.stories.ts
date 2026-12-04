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
  type: 'button' | 'submit' | 'reset';
  text: string;
  vgrAriaLabel: string;
  icon: keyof typeof icons;
}

const meta: Meta<VgrButtonArgs> = {
  title: 'Components/VgrButton',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
  Knapp med stöd för ikoner och tillgänglighetsattribut. Vid användning av \`disabled\`, notera:

  <ol>
  <li>Använd \`disabled\` sparsamt, helst bara när det absolut behövs.</li>
  <li>Om man måste använda disabled rekommenderas starkt att kombinera det med en förklarande text i \`srOnlyDisabledReason\`. Den läses upp av skärmläsare.</li>
  <li>För att kunna fokuseras vid tangentbordsnavigation får knappen attributet aria-disabled i stället för äkta disabled. Som du kommer märka går det alltså att tabba till en disabled knapp.</li>
  </ol>

  <a href="https://css-tricks.com/making-disabled-buttons-more-inclusive/" target="_blank">Lite goda tankar om disabled buttons</a>

  <a href="https://design.vgregion.se/89f13106b/p/235124-knapp" target="_blank">Länk till komponenten i designsystemet, zeroheight</a>
  `,
      },
    },
  },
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
    type: {
      control: { type: 'select' },
      options: ['button', 'submit', 'reset'],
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
    type: 'button',
    disabled: false,
    srOnlyDisabledReason: '',
    text: 'Klicka här',
    vgrAriaLabel: 'Klicka här för att gå vidare',
    icon: 'none',
  },
  render: (args) => html`
    <vgr-button
      variant=${args.variant}
      ?disabled=${args.disabled}
      @vgrClick=${() => console.log('vgrClick fired')}
      text=${args.text}
      vgr-aria-label=${args.vgrAriaLabel}
      .icon=${icons[args.icon]}
      .type=${args.type}
    >
    </vgr-button>
  `,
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
