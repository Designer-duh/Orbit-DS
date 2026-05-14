import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import BreadcrumbDemo from '../../examples/breadcrumb-demo'

const meta: Meta<typeof BreadcrumbDemo> = {
  title: 'Components/Breadcrumb',
  component: BreadcrumbDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof BreadcrumbDemo>

export const Default: Story = {}
