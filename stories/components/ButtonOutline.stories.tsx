import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ButtonOutline from '../../examples/button-outline'

const meta: Meta<typeof ButtonOutline> = {
  title: 'Components/Button',
  component: ButtonOutline,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ButtonOutline>

export const Outline: Story = {}
