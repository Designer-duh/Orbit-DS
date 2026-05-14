import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import PaginationDemo from '../../examples/pagination-demo'

const meta: Meta<typeof PaginationDemo> = {
  title: 'Components/Pagination',
  component: PaginationDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof PaginationDemo>

export const Default: Story = {}
