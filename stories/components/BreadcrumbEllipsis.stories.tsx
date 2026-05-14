import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import BreadcrumbEllipsis from '../../examples/breadcrumb-ellipsis'

const meta: Meta<typeof BreadcrumbEllipsis> = {
  title: 'Components/Breadcrumb',
  component: BreadcrumbEllipsis,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof BreadcrumbEllipsis>

export const Ellipsis: Story = {}
