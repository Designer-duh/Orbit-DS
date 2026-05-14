import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import CarouselApi from '../../examples/carousel-api'

const meta: Meta<typeof CarouselApi> = {
  title: 'Components/Carousel',
  component: CarouselApi,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof CarouselApi>

export const Api: Story = {}
