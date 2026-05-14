import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import KbdDemo from '../../examples/kbd-demo'

const meta: Meta<typeof KbdDemo> = {
  title: 'Components/Kbd',
  component: KbdDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof KbdDemo>

export const Default: Story = {}
