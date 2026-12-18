import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';
import { disabledExplanation } from '../src/textHelpers';

type VgrDropdownArgs = {};

const meta: Meta = {
  title: 'Components/VgrDropdown',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
  Dropdown som fyller syftet med en HTML-Select och stödjer mer avancerade funktioner.
  <br /><br />
  <a href="https://design.vgregion.se/89f13106b/p/86f832-dropdown" target="_blank">Länk till komponenten i designsystemet, zeroheight</a> 
  <br /><br />
  ${disabledExplanation}
          `,
      },
    },
  },
  argTypes: {},
  args: {},
  render: (args) => html`<vgr-dropdown></vgr-dropdown>`,
};

export default meta;

type Story = StoryObj<VgrDropdownArgs>;

export const Default: Story = {};
