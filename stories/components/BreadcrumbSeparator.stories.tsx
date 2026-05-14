import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import BreadcrumbSeparator from '../../examples/breadcrumb-separator'

const meta: Meta<typeof BreadcrumbSeparator> = {
  title: 'Components/Breadcrumb',
  component: BreadcrumbSeparator,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof BreadcrumbSeparator>

export const Separator: Story = {}
