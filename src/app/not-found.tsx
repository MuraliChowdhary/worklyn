import Link from 'next/link';
import { Button } from '@/src/components/ui/button';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
      <h1 className="text-7xl font-bold text-primary">404</h1>

      <h2 className="mt-4 text-2xl font-semibold">
        Page not found
      </h2>

      <p className="mt-2 max-w-md text-sm text-muted-foreground">
        Sorry, the page you are looking for doesn’t exist or may have been moved.
      </p>

      <div className="mt-6 flex gap-4">
        <Button asChild>
          <Link href="/">Go home</Link>
        </Button>

        <Button variant="outline" asChild>
          <Link href="/dashboard">Go to dashboard</Link>
        </Button>
      </div>
    </div>
  );
}
