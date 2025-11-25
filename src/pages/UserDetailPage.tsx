import { useParams, Link } from "react-router-dom";
import { useUser } from "@/hooks/use-users";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowLeft, Mail, Phone, Globe } from "lucide-react";
import LoadingSpinner from "@/components/LoadingSpinner";

export default function UserDetailPage() {
  const { userId } = useParams<{ userId: string }>();
  const { data: user, isLoading, error } = useUser(Number(userId));

  if (isLoading) {
    return <LoadingSpinner />;
  }

  if (error || !user) {
    return (
      <div className="px-4 py-8">
        <Card>
          <CardHeader>
            <CardTitle>Error</CardTitle>
            <CardDescription className="text-destructive">
              User not found or error loading user details
            </CardDescription>
          </CardHeader>
        </Card>
      </div>
    );
  }

  return (
    <div className="px-4 py-8">
      <div className="mb-6">
        <Button variant="ghost" asChild>
          <Link to="/users">
            <ArrowLeft className="mr-2 size-4" />
            Back to Users
          </Link>
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">{user.name}</CardTitle>
          <CardDescription>@{user.username}</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-2">
            <Mail className="size-4 text-muted-foreground" />
            <span>{user.email}</span>
          </div>
          {user.phone && (
            <div className="flex items-center gap-2">
              <Phone className="size-4 text-muted-foreground" />
              <span>{user.phone}</span>
            </div>
          )}
          {user.website && (
            <div className="flex items-center gap-2">
              <Globe className="size-4 text-muted-foreground" />
              <a
                href={`https://${user.website}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                {user.website}
              </a>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
