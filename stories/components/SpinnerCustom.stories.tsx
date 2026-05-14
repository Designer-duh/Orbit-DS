import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import SpinnerCustom from '../../examples/spinner-custom'

const meta: Meta<typeof SpinnerCustom> = {
  title: 'Components/Spinner',
  component: SpinnerCustom,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof SpinnerCustom>

export const Custom: Story = {}
