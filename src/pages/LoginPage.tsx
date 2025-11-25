import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Mail, Lock, Loader2, ArrowRight, Github, Chrome } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import AppLogo from "@/components/AppLogo";
import { Link } from "react-router-dom";

const loginSchema = z.object({
  email: z.email({ message: "Please enter a valid email address." }),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters." }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

const LoginPage = () => {
  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
    mode: "onBlur",
  });

  const isLoading = form.formState.isSubmitting;

  const onSubmit = async (values: LoginFormValues) => {
    const loadingToastId = toast.loading("Attempting to log in...");

    return new Promise<void>((resolve) => {
      setTimeout(() => {
        toast.dismiss(loadingToastId);

        if (
          values.email === "test@example.com" &&
          values.password === "password123"
        ) {
          toast.success("Login Successful!", { description: "Welcome back!" });
        } else {
          toast.error("Login Failed", {
            description: "Invalid email or password. Please try again.",
          });
        }

        resolve();
      }, 2000);
    });
  };

  return (
    <div
      className="
        relative flex min-h-screen items-center justify-center p-4 
        bg-background overflow-hidden
      "
    >
      {/* Background blobs */}
      <div className="absolute top-8 left-6 size-64 rounded-full bg-primary/20 blur-3xl pointer-events-none" />
      <div className="absolute bottom-8 right-6 size-72 rounded-full bg-secondary/30 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 size-80 rounded-full bg-accent/20 blur-3xl pointer-events-none" />

      <Card className="w-full max-w-sm shadow-xl border-border/50 backdrop-blur-md bg-card/90">
        <CardHeader className="text-center space-y-3">
          <div className="flex justify-center">
            <div className="h-14 w-14 rounded-xl bg-primary/15 flex items-center justify-center">
              <AppLogo />
            </div>
          </div>

          <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
          <CardDescription className="text-muted-foreground text-sm">
            Login to continue your journey.
          </CardDescription>
        </CardHeader>

        <CardContent>
          {/* Social Login Buttons */}
          <div className="space-y-3">
            <Button variant="outline" className="w-full flex gap-2">
              <Github className="size-4" />
              Continue with GitHub
            </Button>

            <Button variant="outline" className="w-full flex gap-2">
              <Chrome className="size-4" />
              Continue with Google
            </Button>

            <Separator className="my-4" />
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
              {/* EMAIL */}
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email</FormLabel>
                    <div className="relative flex items-center">
                      <Mail className="absolute left-3 size-4 text-muted-foreground" />
                      <FormControl>
                        <Input
                          type="email"
                          placeholder="you@example.com"
                          className="pl-9"
                          disabled={isLoading}
                          {...field}
                        />
                      </FormControl>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* PASSWORD */}
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Password</FormLabel>
                    <div className="relative flex items-center">
                      <Lock className="absolute left-3 size-4 text-muted-foreground" />
                      <FormControl>
                        <Input
                          type="password"
                          placeholder="********"
                          className="pl-9"
                          disabled={isLoading}
                          {...field}
                        />
                      </FormControl>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {/* Reset Link */}
              <div className="flex justify-end">
                <button
                  type="button"
                  className="text-sm text-primary hover:underline"
                  onClick={() =>
                    toast.info("Reset Link Sent (demo)", {
                      description: "We have sent a password reset link.",
                    })
                  }
                >
                  Forgot Password?
                </button>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                className="w-full mt-2"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Authenticating...
                  </>
                ) : (
                  <>
                    Sign In
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>

        <CardFooter className="justify-center pb-4">
          <p className="text-sm text-center text-muted-foreground">
            Don’t have an account?{" "}
            <Link
              to="/signup"
              className="font-medium text-primary hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
};

export default LoginPage;
