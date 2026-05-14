import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ButtonRounded from '../../examples/button-rounded'

const meta: Meta<typeof ButtonRounded> = {
  title: 'Components/Button',
  component: ButtonRounded,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ButtonRounded>

export const Rounded: Story = {}
