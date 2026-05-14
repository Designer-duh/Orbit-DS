import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ButtonIcon from '../../examples/button-icon'

const meta: Meta<typeof ButtonIcon> = {
  title: 'Components/Button',
  component: ButtonIcon,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ButtonIcon>

export const Icon: Story = {}
