import { useRouteError, isRouteErrorResponse } from "react-router-dom";
import { AlertTriangle } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const RouteErrorBoundary = () => {
  const error = useRouteError();

  let message = "An unexpected error occurred.";
  let title = "Something went wrong";

  if (isRouteErrorResponse(error)) {
    title = `Error ${error.status}`;
    message = error.statusText || message;
  } else if (error instanceof Error) {
    message = error.message;
  }

  const handleReload = () => {
    window.location.reload();
  };

  return (
    <div
      className="
        relative flex min-h-screen items-center justify-center
        bg-background overflow-hidden p-4
      "
    >
      {/* Soft gradient blobs */}
      <div className="pointer-events-none absolute -top-24 -left-10 h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-secondary/20 blur-3xl" />
      <div className="pointer-events-none absolute inset-x-1/4 -bottom-24 h-72 w-96 rounded-full bg-accent/15 blur-3xl" />

      <Card className="relative z-10 w-full max-w-xl border-border/60 bg-card/90 backdrop-blur-md shadow-xl">
        <CardHeader className="flex flex-col items-center text-center space-y-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-destructive/10">
            <AlertTriangle className="h-6 w-6 text-destructive" />
          </div>

          <CardTitle className="text-2xl font-semibold tracking-tight">
            {title}
          </CardTitle>

          <CardDescription className="max-w-md text-sm text-muted-foreground">
            Something broke while loading this page. You can try reloading.
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="rounded-lg bg-muted/70 p-4 text-left">
            <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground mb-1">
              Error details
            </p>
            <code className="block whitespace-pre-wrap wrap-break-word` text-sm">
              {message}
            </code>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-3 sm:flex-row sm:justify-end">
          <Button className="w-full sm:w-auto" onClick={handleReload}>
            Reload Page
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
};
