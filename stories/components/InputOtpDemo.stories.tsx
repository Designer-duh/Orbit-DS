import type { Meta, StoryObj } from '@storybook/nextjs-vite'
import InputOtpDemo from '../../examples/input-otp-demo'

const meta: Meta<typeof InputOtpDemo> = {
  title: 'Components/InputOTP',
  component: InputOtpDemo,
  tags: ['autodocs'],
  parameters: { layout: 'centered' },
}
export default meta
type Story = StoryObj<typeof InputOtpDemo>

export const Default: Story = {}
