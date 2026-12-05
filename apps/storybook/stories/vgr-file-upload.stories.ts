import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { html } from 'lit';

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
  argTypes: {},
  args: {},
  render: () => html`<vgr-file-upload></vgr-file-upload>`,
};

export default meta;

type Story = StoryObj;

export const Default: Story = {};
