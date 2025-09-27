import type { Meta, StoryObj } from '@storybook/react';

import { Navbar, NavLink } from '../navbar';

const meta = {
  title: 'UI/Navbar',
  component: Navbar,
  parameters: {
    layout: 'fullscreen',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Navbar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => <Navbar />,
};

export const WithCustomLogo: Story = {
  render: () => (
    <Navbar
      logo={
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">B</span>
          </div>
          <span className="text-xl font-bold text-neutral-900 dark:text-neutral-100">
            bettr-ai
          </span>
        </div>
      }
    />
  ),
};

export const WithNavigationLinks: Story = {
  render: () => (
    <Navbar>
      <div className="flex items-center space-x-6">
        <NavLink href="/features">Features</NavLink>
        <NavLink href="/pricing">Pricing</NavLink>
        <NavLink href="/docs">Documentation</NavLink>
        <NavLink href="/blog">Blog</NavLink>
      </div>
    </Navbar>
  ),
};

export const WithContent: Story = {
  render: () => (
    <div>
      <Navbar>
        <div className="flex items-center space-x-6">
          <NavLink href="/dashboard">Dashboard</NavLink>
          <NavLink href="/analytics">Analytics</NavLink>
          <NavLink href="/settings">Settings</NavLink>
        </div>
      </Navbar>
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold text-center text-neutral-900 dark:text-neutral-100">
          Page Content Below Navbar
        </h1>
        <p className="text-center text-neutral-600 dark:text-neutral-400 mt-4">
          This demonstrates how the navbar appears with page content.
        </p>
      </div>
    </div>
  ),
};

export const DarkMode: Story = {
  parameters: {
    backgrounds: { default: 'dark' },
  },
  render: () => (
    <div className="dark">
      <Navbar>
        <div className="flex items-center space-x-6">
          <NavLink href="/products">Products</NavLink>
          <NavLink href="/solutions">Solutions</NavLink>
          <NavLink href="/support">Support</NavLink>
        </div>
      </Navbar>
    </div>
  ),
};