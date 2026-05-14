import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import CarouselSpacing from '../../examples/carousel-spacing'

const meta: Meta<typeof CarouselSpacing> = {
  title: 'Components/Carousel',
  component: CarouselSpacing,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof CarouselSpacing>

export const Spacing: Story = {}
