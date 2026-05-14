import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import BreadcrumbDropdown from '../../examples/breadcrumb-dropdown'

const meta: Meta<typeof BreadcrumbDropdown> = {
  title: 'Components/Breadcrumb',
  component: BreadcrumbDropdown,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof BreadcrumbDropdown>

export const Dropdown: Story = {}
