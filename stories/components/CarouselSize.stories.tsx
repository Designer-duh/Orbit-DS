import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import CarouselSize from '../../examples/carousel-size'

const meta: Meta<typeof CarouselSize> = {
  title: 'Components/Carousel',
  component: CarouselSize,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof CarouselSize>

export const Size: Story = {}
