import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import CarouselOrientation from '../../examples/carousel-orientation'

const meta: Meta<typeof CarouselOrientation> = {
  title: 'Components/Carousel',
  component: CarouselOrientation,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof CarouselOrientation>

export const Orientation: Story = {}
