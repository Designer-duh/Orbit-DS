import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ButtonGroupDemo from '../../examples/button-group-demo'

const meta: Meta<typeof ButtonGroupDemo> = {
  title: 'Components/ButtonGroup',
  component: ButtonGroupDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ButtonGroupDemo>

export const Default: Story = {}
