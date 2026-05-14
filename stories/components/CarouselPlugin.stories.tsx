import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import CarouselPlugin from '../../examples/carousel-plugin'

const meta: Meta<typeof CarouselPlugin> = {
  title: 'Components/Carousel',
  component: CarouselPlugin,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof CarouselPlugin>

export const Plugin: Story = {}
