import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import InputGroupSpinner from '../../examples/input-group-spinner'

const meta: Meta<typeof InputGroupSpinner> = {
  title: 'Components/InputGroup',
  component: InputGroupSpinner,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof InputGroupSpinner>

export const Spinner: Story = {}
