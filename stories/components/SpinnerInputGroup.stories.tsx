import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import SpinnerInputGroup from '../../examples/spinner-input-group'

const meta: Meta<typeof SpinnerInputGroup> = {
  title: 'Components/Spinner',
  component: SpinnerInputGroup,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof SpinnerInputGroup>

export const InputGroup: Story = {}
