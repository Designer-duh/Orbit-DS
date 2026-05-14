import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import CalendarDemo from '../../examples/calendar-demo'

const meta: Meta<typeof CalendarDemo> = {
  title: 'Components/Calendar',
  component: CalendarDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof CalendarDemo>

export const Default: Story = {}
