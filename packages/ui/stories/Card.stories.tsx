import type { Meta, StoryObj } from '@storybook/react';

import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../card';
import { Button } from '../button';

const meta = {
  title: 'UI/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <Card className="w-96">
      <CardHeader>
        <CardTitle>Card Title</CardTitle>
        <CardDescription>
          This is a description of the card content. It provides context about what the card contains.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          This is the main content area of the card. You can put any content here including text, images, forms, or other components.
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="primary">Action</Button>
        <Button variant="ghost">Cancel</Button>
      </CardFooter>
    </Card>
  ),
};

export const Simple: Story = {
  render: () => (
    <Card className="w-96">
      <CardContent className="pt-6">
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Simple Card</h3>
          <p className="text-sm text-neutral-600 dark:text-neutral-400">
            A simple card without header or footer sections.
          </p>
          <Button variant="secondary" size="sm">
            Learn More
          </Button>
        </div>
      </CardContent>
    </Card>
  ),
};

export const WithImage: Story = {
  render: () => (
    <Card className="w-96">
      <div className="aspect-video rounded-t-xl bg-gradient-to-br from-brand-400 to-brand-600" />
      <CardHeader>
        <CardTitle>Featured Content</CardTitle>
        <CardDescription>
          This card includes an image placeholder at the top.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          Perfect for showcasing featured content, blog posts, or product highlights.
        </p>
      </CardContent>
      <CardFooter>
        <Button variant="primary" className="w-full">
          View Details
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const Grid: Story = {
  render: () => (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 max-w-6xl">
      {Array.from({ length: 6 }).map((_, i) => (
        <Card key={i}>
          <CardHeader>
            <CardTitle>Card {i + 1}</CardTitle>
            <CardDescription>
              Description for card number {i + 1}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-neutral-600 dark:text-neutral-400">
              Content for this card goes here.
            </p>
          </CardContent>
          <CardFooter>
            <Button variant="secondary" size="sm">
              Action
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  ),
};