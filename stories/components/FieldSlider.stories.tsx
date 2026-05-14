import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import FieldSlider from '../../examples/field-slider'

const meta: Meta<typeof FieldSlider> = {
  title: 'Components/Field',
  component: FieldSlider,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof FieldSlider>

export const Slider: Story = {}
