import { HeartPulse } from "lucide-react";

export default function Header() {
  return (
    <header className="border-b">
      <div className="container mx-auto flex h-16 items-center px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <HeartPulse className="h-8 w-8 text-primary" />
          <h1 className="text-2xl font-bold text-foreground">PulseFlow</h1>
        </div>
      </div>
    </header>
  );
}
