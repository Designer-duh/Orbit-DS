import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import BreadcrumbResponsive from '../../examples/breadcrumb-responsive'

const meta: Meta<typeof BreadcrumbResponsive> = {
  title: 'Components/Breadcrumb',
  component: BreadcrumbResponsive,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof BreadcrumbResponsive>

export const Responsive: Story = {}
