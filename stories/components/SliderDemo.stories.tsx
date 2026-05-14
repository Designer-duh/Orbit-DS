import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import SliderDemo from '../../examples/slider-demo'

const meta: Meta<typeof SliderDemo> = {
  title: 'Components/Slider',
  component: SliderDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof SliderDemo>

export const Default: Story = {}
