import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { BookOpen, Loader2, Users } from "lucide-react";
import { User } from "@supabase/supabase-js";

interface MyClassesProps {
  user: User;
}

interface ClassData {
  id: string;
  courses: { code: string; title: string; credit_hours: number };
  academic_terms: { name: string };
  student_count: number;
}

const MyClasses = ({ user }: MyClassesProps) => {
  const [classes, setClasses] = useState<ClassData[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyClasses();
  }, [user]);

  const fetchMyClasses = async () => {
    try {
      const { data: classesData, error } = await supabase
        .from("classes")
        .select(`
          *,
          courses (code, title, credit_hours),
          academic_terms (name)
        `)
        .eq("lecturer_id", user.id);

      if (error) throw error;

      // Get student count for each class
      const classesWithCounts = await Promise.all(
        (classesData || []).map(async (cls) => {
          const { count } = await supabase
            .from("course_registrations")
            .select("*", { count: "exact", head: true })
            .eq("class_id", cls.id);

          return {
            ...cls,
            student_count: count || 0
          };
        })
      );

      setClasses(classesWithCounts);
    } catch (error) {
      console.error("Error fetching classes:", error);
      toast.error("Failed to load classes");
    } finally {
      setLoading(false);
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
          My Classes
        </CardTitle>
      </CardHeader>
      <CardContent>
        {classes.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No classes assigned yet
          </div>
        ) : (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Course Code</TableHead>
                  <TableHead>Course Title</TableHead>
                  <TableHead>Term</TableHead>
                  <TableHead>Credit Hours</TableHead>
                  <TableHead>Students</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {classes.map((cls) => (
                  <TableRow key={cls.id}>
                    <TableCell className="font-medium">{cls.courses.code}</TableCell>
                    <TableCell>{cls.courses.title}</TableCell>
                    <TableCell>{cls.academic_terms.name}</TableCell>
                    <TableCell>{cls.courses.credit_hours}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        {cls.student_count}
                      </div>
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

export default MyClasses;