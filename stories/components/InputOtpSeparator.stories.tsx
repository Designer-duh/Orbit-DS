import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import InputOtpSeparator from '../../examples/input-otp-separator'

const meta: Meta<typeof InputOtpSeparator> = {
  title: 'Components/InputOTP',
  component: InputOtpSeparator,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof InputOtpSeparator>

export const Separator: Story = {}
