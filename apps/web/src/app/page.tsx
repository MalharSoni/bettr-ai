import { Button, Card, Navbar } from '@bettr-ai/ui';

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-neutral-900 dark:text-neutral-50 mb-4">
              Welcome to bettr-ai
            </h1>
            <p className="text-lg text-neutral-600 dark:text-neutral-400 mb-8">
              AI-powered application with modern design system
            </p>
            <div className="flex gap-4 justify-center">
              <Button variant="primary" size="lg">
                <a href="/demo">Try Demo</a>
              </Button>
              <Button variant="secondary" size="lg">
                <a href="/login">Sign In</a>
              </Button>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <h3 className="text-xl font-semibold mb-2">Design System</h3>
              <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                Built with shadcn/ui and custom design tokens
              </p>
              <Button variant="secondary">Learn More</Button>
            </Card>

            <Card>
              <h3 className="text-xl font-semibold mb-2">Authentication</h3>
              <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                Supabase Magic Link authentication
              </p>
              <Button variant="secondary">Sign In</Button>
            </Card>

            <Card>
              <h3 className="text-xl font-semibold mb-2">Redis Cache</h3>
              <p className="text-neutral-600 dark:text-neutral-400 mb-4">
                Upstash Redis for fast data caching
              </p>
              <Button variant="secondary">View Docs</Button>
            </Card>
          </div>
        </div>
      </main>
    </>
  );
}