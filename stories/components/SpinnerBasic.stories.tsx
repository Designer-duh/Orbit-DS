import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import SpinnerBasic from '../../examples/spinner-basic'

const meta: Meta<typeof SpinnerBasic> = {
  title: 'Components/Spinner',
  component: SpinnerBasic,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof SpinnerBasic>

export const Basic: Story = {}
