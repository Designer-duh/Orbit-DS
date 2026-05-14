import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import ButtonLoading from '../../examples/button-loading'

const meta: Meta<typeof ButtonLoading> = {
  title: 'Components/Button',
  component: ButtonLoading,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof ButtonLoading>

export const Loading: Story = {}
