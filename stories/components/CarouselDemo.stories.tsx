import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import CarouselDemo from '../../examples/carousel-demo'

const meta: Meta<typeof CarouselDemo> = {
  title: 'Components/Carousel',
  component: CarouselDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof CarouselDemo>

export const Default: Story = {}
