import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { BookOpen, Loader2, Plus, Trash2 } from "lucide-react";
import { User } from "@supabase/supabase-js";

interface CourseRegistrationProps {
  user: User;
}

interface AvailableClass {
  id: string;
  courses: { code: string; title: string; credit_hours: number };
  academic_terms: { name: string; is_active: boolean };
  lecturer: string;
  isRegistered: boolean;
}

const CourseRegistration = ({ user }: CourseRegistrationProps) => {
  const [classes, setClasses] = useState<AvailableClass[]>([]);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState<string | null>(null);

  useEffect(() => {
    fetchClasses();
  }, [user]);

  const fetchClasses = async () => {
    try {
      // Fetch all active classes
      const { data: classesData, error: classesError } = await supabase
        .from("classes")
        .select(`
          *,
          courses (code, title, credit_hours),
          academic_terms (name, is_active)
        `);

      if (classesError) {
        console.error("Error fetching classes:", classesError);
        throw classesError;
      }
      
      console.log("Fetched classes:", classesData);

      // Fetch student's registrations
      const { data: registrations } = await supabase
        .from("course_registrations")
        .select("class_id")
        .eq("student_id", user.id);

      const registeredClassIds = new Set(registrations?.map(r => r.class_id) || []);

      // Fetch lecturer names
      const classesWithDetails = await Promise.all(
        (classesData || []).map(async (cls) => {
          const { data: lecturer } = await supabase
            .from("profiles")
            .select("full_name")
            .eq("id", cls.lecturer_id)
            .single();

          return {
            ...cls,
            lecturer: lecturer?.full_name || "Unknown",
            isRegistered: registeredClassIds.has(cls.id)
          };
        })
      );

      // Only show classes from active terms
      const activeClasses = classesWithDetails.filter(cls => cls.academic_terms.is_active);
      setClasses(activeClasses);
    } catch (error) {
      console.error("Error fetching classes:", error);
      toast.error("Failed to load courses");
    } finally {
      setLoading(false);
    }
  };

  const registerCourse = async (classId: string) => {
    setProcessing(classId);
    try {
      const { error } = await supabase
        .from("course_registrations")
        .insert({
          class_id: classId,
          student_id: user.id
        });

      if (error) throw error;

      toast.success("Successfully registered for course");
      fetchClasses();
    } catch (error) {
      console.error("Error registering course:", error);
      toast.error("Failed to register for course");
    } finally {
      setProcessing(null);
    }
  };

  const unregisterCourse = async (classId: string) => {
    if (!confirm("Are you sure you want to drop this course?")) return;

    setProcessing(classId);
    try {
      const { error } = await supabase
        .from("course_registrations")
        .delete()
        .eq("class_id", classId)
        .eq("student_id", user.id);

      if (error) throw error;

      toast.success("Successfully dropped course");
      fetchClasses();
    } catch (error) {
      console.error("Error dropping course:", error);
      toast.error("Failed to drop course");
    } finally {
      setProcessing(null);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BookOpen className="h-5 w-5" />
          Course Registration
        </CardTitle>
      </CardHeader>
      <CardContent>
        {classes.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No courses available for registration
          </div>
        ) : (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Course Code</TableHead>
                  <TableHead>Course Title</TableHead>
                  <TableHead>Credits</TableHead>
                  <TableHead>Lecturer</TableHead>
                  <TableHead>Term</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {classes.map((cls) => (
                  <TableRow key={cls.id}>
                    <TableCell className="font-medium">{cls.courses.code}</TableCell>
                    <TableCell>{cls.courses.title}</TableCell>
                    <TableCell>{cls.courses.credit_hours}</TableCell>
                    <TableCell>{cls.lecturer}</TableCell>
                    <TableCell>{cls.academic_terms.name}</TableCell>
                    <TableCell>
                      {cls.isRegistered ? (
                        <Badge variant="default">Registered</Badge>
                      ) : (
                        <Badge variant="outline">Available</Badge>
                      )}
                    </TableCell>
                    <TableCell>
                      {cls.isRegistered ? (
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => unregisterCourse(cls.id)}
                          disabled={processing === cls.id}
                        >
                          <Trash2 className="h-4 w-4 mr-1" />
                          Drop
                        </Button>
                      ) : (
                        <Button
                          size="sm"
                          onClick={() => registerCourse(cls.id)}
                          disabled={processing === cls.id}
                        >
                          <Plus className="h-4 w-4 mr-1" />
                          Register
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default CourseRegistration;