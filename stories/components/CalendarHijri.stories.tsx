import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import CalendarHijri from '../../examples/calendar-hijri'

const meta: Meta<typeof CalendarHijri> = {
  title: 'Components/Calendar',
  component: CalendarHijri,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof CalendarHijri>

export const Hijri: Story = {}
