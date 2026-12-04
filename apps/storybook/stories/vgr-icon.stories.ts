import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit-html';
import {
  helpCircle,
  close,
  check,
} from '../../../packages/core/src/assets/svgs.generated';

const icons = { helpCircle, check, close };

interface VgrIconArgs {
  icon: keyof typeof icons;
  size: number;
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
      control: { type: 'number' },
      description: 'Font size in px. The icon is 1em.',
    },
  },
  args: {
    icon: 'check',
    size: 24,
  },
  render: (args) => html`
    <vgr-icon
      .icon=${icons[args.icon]}
      style="font-size: ${args.size}px"
    ></vgr-icon>
  `,
};

export default meta;
type Story = StoryObj<VgrIconArgs>;

export const Default: Story = {};

export const Sizes: Story = {
  render: () => html`
    <div style="display: flex; align-items: center; gap: 16px;">
      ${[16, 24, 32, 48].map(
        (size) =>
          html`<vgr-icon
            .icon=${check}
            style="font-size: ${size}px"
          ></vgr-icon>`
      )}
    </div>
  `,
};
