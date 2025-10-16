import { useState } from "react";
import { User } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GraduationCap, LogOut } from "lucide-react";
import { toast } from "sonner";
import MyClasses from "@/components/lecturer/MyClasses";
import EnterResults from "@/components/lecturer/EnterResults";

interface LecturerDashboardProps {
  user: User;
}

const LecturerDashboard = ({ user }: LecturerDashboardProps) => {
  const navigate = useNavigate();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    try {
      await supabase.auth.signOut();
      toast.success("Logged out successfully");
      navigate("/");
    } catch (error) {
      toast.error("Failed to log out");
    } finally {
      setIsLoggingOut(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      {/* Header */}
      <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <GraduationCap className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-xl font-bold">Lecturer Dashboard</h1>
              <p className="text-sm text-muted-foreground">Federal Polytechnic Bali</p>
            </div>
          </div>
          <Button
            variant="outline"
            onClick={handleLogout}
            disabled={isLoggingOut}
          >
            <LogOut className="mr-2 h-4 w-4" />
            {isLoggingOut ? "Logging out..." : "Logout"}
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-2">Welcome back, Lecturer</h2>
          <p className="text-muted-foreground">Manage your classes and student assessments</p>
        </div>

        <Tabs defaultValue="classes" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="classes">My Classes</TabsTrigger>
            <TabsTrigger value="results">Enter Results</TabsTrigger>
          </TabsList>

          <TabsContent value="classes">
            <MyClasses user={user} />
          </TabsContent>

          <TabsContent value="results">
            <EnterResults user={user} />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default LecturerDashboard;