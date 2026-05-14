import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import SpinnerColor from '../../examples/spinner-color'

const meta: Meta<typeof SpinnerColor> = {
  title: 'Components/Spinner',
  component: SpinnerColor,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof SpinnerColor>

export const Color: Story = {}
