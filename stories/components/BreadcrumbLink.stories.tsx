import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import BreadcrumbLink from '../../examples/breadcrumb-link'

const meta: Meta<typeof BreadcrumbLink> = {
  title: 'Components/Breadcrumb',
  component: BreadcrumbLink,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof BreadcrumbLink>

export const Link: Story = {}
