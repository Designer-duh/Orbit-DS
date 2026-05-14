import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import InputOtpControlled from '../../examples/input-otp-controlled'

const meta: Meta<typeof InputOtpControlled> = {
  title: 'Components/InputOTP',
  component: InputOtpControlled,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof InputOtpControlled>

export const Controlled: Story = {}
