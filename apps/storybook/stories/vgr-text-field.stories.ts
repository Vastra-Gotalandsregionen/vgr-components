import type { Meta, StoryObj } from '@storybook/web-components-vite';
import type { VgrInfoContent } from '@vastra-gotalandsregionen/components-core';
import { html } from 'lit';

interface VgrTextFieldArgs {
  type: 'text' | 'textarea' | 'number' | 'email' | 'password' | 'tel' | 'url';
  label: string;
  value: string;
  placeholder: string;
  helpText: string;
  info?: VgrInfoContent;
  error: string;
  rows: number;
  disabled: boolean;
  srOnlyDisabledReason: string;
  required: boolean;
  optional: boolean;
  autoComplete: boolean;
}

const meta: Meta<VgrTextFieldArgs> = {
  title: 'Components/VgrTextField',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
  Textfält med stöd för bl a label och stödtexter. Vid användning av \`disabled\`, notera:

  <ol>
  <li>Använd \`disabled\` sparsamt och med eftertanke då det kan vara förvirrande ur tillgänglighetsperspektiv.</li>
  <li>Om man måste använda disabled rekommenderas starkt att kombinera det med en förklarande text i \`srOnlyDisabledReason\`. Den läses upp av skärmläsare.</li>
  <li>För att kunna fokuseras vid tangentbordsnavigation får fältet attributet aria-disabled i stället för äkta disabled. Som du kommer märka går det alltså att tabba till ett disabled fält.</li>
  </ol>

  <a href="https://design.vgregion.se/89f13106b/p/235124-knapp" target="_blank">Länk till komponenten i designsystemet, zeroheight</a>
  `,
      },
    },
  },
  argTypes: {
    type: {
      control: 'select',
      options: [
        'text',
        'textarea',
        'number',
        'email',
        'password',
        'tel',
        'url',
      ],
    },
    label: { control: 'text' },
    value: { control: 'text' },
    placeholder: { control: 'text' },
    helpText: { control: 'text' },
    info: {
      control: 'object',
      description:
        'Innehållet i inforutan: `text` och en valfri `title`. Utelämnas den visas ingen inforuta.',
    },
    error: { control: 'text' },
    rows: {
      control: 'number',
      description: 'Används bara när type är textarea',
    },
    disabled: { control: 'boolean' },
    srOnlyDisabledReason: {
      control: 'text',
      description:
        'Förklaring som bara läses upp av skärmläsare. Visas bara när fältet är inaktivt.',
    },
    required: { control: 'boolean' },
    optional: { control: 'boolean' },
    autoComplete: { control: 'boolean' },
  },
  args: {
    type: 'text',
    label: 'Förnamn',
    value: '',
    placeholder: '',
    helpText: '',
    info: undefined,
    error: '',
    rows: 4,
    disabled: false,
    srOnlyDisabledReason: '',
    required: false,
    optional: false,
    autoComplete: false,
  },
  render: (args) => html`
    <div style="max-width: 24rem; padding: 1rem 1rem 10rem;">
      <vgr-text-field
        .type=${args.type}
        .label=${args.label}
        .value=${args.value}
        .placeholder=${args.placeholder}
        .helpText=${args.helpText}
        .info=${args.info}
        .error=${args.error}
        .rows=${args.rows}
        .disabled=${args.disabled}
        .srOnlyDisabledReason=${args.srOnlyDisabledReason}
        .required=${args.required}
        .optional=${args.optional}
        .autoComplete=${args.autoComplete}
      ></vgr-text-field>
    </div>
  `,
};

export default meta;

type Story = StoryObj<VgrTextFieldArgs>;

export const Default: Story = {};

export const WithValue: Story = {
  args: { value: 'Anna' },
};

export const WithPlaceholder: Story = {
  args: { placeholder: 'Skriv ditt förnamn' },
};

export const Required: Story = {
  args: { required: true },
};

export const Optional: Story = {
  args: { optional: true },
};

export const WithHelpText: Story = {
  args: { helpText: 'Som det står i ditt pass.' },
};

export const WithInfo: Story = {
  args: {
    label: 'Personnummer',
    info: {
      text: 'Personnumret används för att identifiera dig i våra system. Ange tolv siffror.',
    },
  },
};

export const WithInfoAndTitle: Story = {
  args: {
    label: 'Dokumenttyp',
    info: {
      title: 'Regionövergripande dokument',
      text: 'Inkluderar övergripande dokument som gäller för alla verksamheter och förvaltningar i Västra Götalandsregionen.',
    },
  },
};

export const WithError: Story = {
  args: {
    label: 'E-post',
    type: 'email',
    value: 'anna@',
    error: 'Ange en giltig e-postadress',
  },
};

export const Disabled: Story = {
  args: {
    value: 'Går inte att ändra',
    disabled: true,
    srOnlyDisabledReason:
      'Värdet hämtas från ditt konto och kan inte ändras här.',
  },
};

export const TextareaType: Story = {
  args: {
    type: 'textarea',
    label: 'Meddelande',
    rows: 5,
    helpText: 'Max 500 tecken.',
  },
};

export const PasswordType: Story = {
  args: { type: 'password', label: 'Lösenord', required: true },
};

export const NumberType: Story = {
  args: { type: 'number', label: 'Antal', value: '3' },
};
