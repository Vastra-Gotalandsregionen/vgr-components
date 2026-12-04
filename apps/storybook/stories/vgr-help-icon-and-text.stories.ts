import type { Meta, StoryObj } from '@storybook/web-components-vite';
import type { VgrInfoContent } from '@vastra-gotalandsregionen/components-core';
import { html } from 'lit';

interface VgrHelpIconAndTextArgs {
  info: VgrInfoContent;
  vgrAriaLabel: string;
}

const meta: Meta<VgrHelpIconAndTextArgs> = {
  title: 'Components/VgrHelpIconAndText',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Komponent som innehåller ikonknapp och informationsruta som visas/döljs vid klick. <br/><br/> <a href="https://design.vgregion.se/89f13106b/p/750cf6-hjalpikon-med-hjalptext" target="_blank">Länk till komponenten i designsystemet, zeroheight</a>',
      },
    },
  },
  argTypes: {
    info: {
      control: 'object',
      description: 'Innehållet i rutan: `text` och en valfri `title`',
    },
    vgrAriaLabel: {
      control: 'text',
      description: 'Etikett på knappen. Tom ger standardtexten.',
    },
  },
  args: {
    info: {
      text: 'Här står en kort förklaring som hjälper användaren att förstå vad som ska fyllas i.',
    },
    vgrAriaLabel: '',
  },
  render: (args) => html`
    <div style="padding: 6rem 2rem;">
      <vgr-help-icon-and-text
        .info=${args.info}
        .vgrAriaLabel=${args.vgrAriaLabel || undefined}
      ></vgr-help-icon-and-text>
    </div>
  `,
};

export default meta;
type Story = StoryObj<VgrHelpIconAndTextArgs>;

export const Default: Story = {};

export const WithTitle: Story = {
  args: {
    info: {
      title: 'Regionövergripande dokument',
      text: 'Här står en kort förklaring som hjälper användaren att förstå vad som ska fyllas i.',
    },
  },
};

export const LongText: Story = {
  args: {
    info: {
      text: 'Det här är en betydligt längre förklaring som sträcker sig över flera rader, för att vi ska se hur rutan och pilen beter sig när innehållet blir större.',
    },
  },
};

// Knappen ligger vid högerkanten så att man kan kontrollera att rutan hålls inom
// skärmen medan pilen fortsätter peka på knappen.
export const NearRightEdge: Story = {
  render: (args) => html`
    <div style="padding: 6rem 0; display: flex; justify-content: flex-end;">
      <vgr-help-icon-and-text
        .info=${args.info}
        .vgrAriaLabel=${args.vgrAriaLabel || undefined}
      ></vgr-help-icon-and-text>
    </div>
  `,
};

// Knappen ligger vid vänsterkanten, samma kontroll åt andra hållet.
export const NearLeftEdge: Story = {
  render: (args) => html`
    <div style="padding: 6rem 0;">
      <vgr-help-icon-and-text
        .info=${args.info}
        .vgrAriaLabel=${args.vgrAriaLabel || undefined}
      ></vgr-help-icon-and-text>
    </div>
  `,
};

// Kontrollerar positioneringen när sidan har scrollats ner till rutan.
export const InsideScrollablePage: Story = {
  render: (args) => html`
    <div style="height: 150vh; padding-top: 80vh; padding-left: 2rem;">
      <vgr-help-icon-and-text
        .info=${args.info}
        .vgrAriaLabel=${args.vgrAriaLabel || undefined}
      ></vgr-help-icon-and-text>
    </div>
  `,
};
