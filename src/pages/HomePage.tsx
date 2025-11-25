import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function HomePage() {
  const features = [
    {
      title: "React 19.2",
      description: "Latest React with improved performance and new features",
    },
    {
      title: "React Compiler",
      description: "Automatic memoization without manual optimization",
    },
    {
      title: "Tailwind v4",
      description: "CSS-first configuration with modern features",
    },
    {
      title: "shadcn/ui",
      description: "Beautiful, accessible, and customizable components",
    },
    {
      title: "TanStack Query",
      description: "Powerful data fetching, caching, and state management",
    },
    {
      title: "TypeScript",
      description: "Full type safety with strict mode enabled",
    },
  ];

  return (
    <div className="px-4 py-8">
      <div className="mb-8">
        <h1 className="mb-2 text-4xl font-bold tracking-tight">
          Welcome to React 19.2
        </h1>
        <p className="text-lg text-muted-foreground">
          Production-grade starter template with modern best practices
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <Card key={feature.title}>
            <CardHeader>
              <CardTitle>{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>{feature.description}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
