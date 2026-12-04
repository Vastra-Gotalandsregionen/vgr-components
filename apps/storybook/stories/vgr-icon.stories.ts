import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit-html';
import {
  helpCircle,
  close,
  check,
} from '../../../packages/core/src/assets/svgs.generated';

const icons = { helpCircle, check, close };

type IconSize = '2.5' | '3' | '4' | '5' | '6';

const sizes: IconSize[] = ['2.5', '3', '4', '5', '6'];

interface VgrIconArgs {
  icon: keyof typeof icons;
  size: IconSize | '';
}

const meta: Meta<VgrIconArgs> = {
  title: 'Components/VgrIcon',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component:
          'Ikon-komponent som renderar input i form av svg-innehåll. Se <a href="/docs/bidra-till-biblioteket-arbeta-med-komponenterna--docs#ikoner" target="_blank">dokumentationsavsnittet om ikoner</a> för att läsa mer om användandet av ikoner. <br/><br />Komponenten finns inte med i designsystemet/zeroheight.',
      },
    },
  },
  argTypes: {
    icon: {
      control: { type: 'select' },
      options: ['helpCircle', 'check', 'close'],
    },
    size: {
      control: { type: 'select' },
      options: ['', ...sizes],
      description:
        'Höjd i Tailwinds spacing-skala (4 = 16px, 6 = 24px). Bredden följer ikonens proportioner. Default (tom) ger 1em, alltså omgivande font-size.',
    },
  },
  args: {
    icon: 'check',
    size: '',
  },
  render: (args) => html`
    <vgr-icon
      .icon=${icons[args.icon]}
      .size=${args.size || undefined}
    ></vgr-icon>
  `,
};

export default meta;

type Story = StoryObj<VgrIconArgs>;

export const Default: Story = {};

export const PresetSizes: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 16px;">
      ${sizes.map(
        (size) => html`<vgr-icon .icon=${check} .size=${size}></vgr-icon>`
      )}
    </div>
  `,
};

export const FollowsFontSize: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 16px;">
      ${[16, 24, 32, 48].map(
        (fontSize) =>
          html`<vgr-icon
            .icon=${check}
            style="font-size: ${fontSize}px"
          ></vgr-icon>`
      )}
    </div>
  `,
};
