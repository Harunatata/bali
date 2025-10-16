import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { ClipboardList, Loader2, Save } from "lucide-react";
import { User } from "@supabase/supabase-js";

interface EnterResultsProps {
  user: User;
}

interface StudentResult {
  registration_id: string;
  student_id: string;
  student_name: string;
  score: number | null;
  grade: string | null;
}

const EnterResults = ({ user }: EnterResultsProps) => {
  const [classes, setClasses] = useState<any[]>([]);
  const [selectedClass, setSelectedClass] = useState("");
  const [students, setStudents] = useState<StudentResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchMyClasses();
  }, [user]);

  useEffect(() => {
    if (selectedClass) {
      fetchStudents();
    }
  }, [selectedClass]);

  const fetchMyClasses = async () => {
    const { data } = await supabase
      .from("classes")
      .select("*, courses(code, title)")
      .eq("lecturer_id", user.id);

    setClasses(data || []);
  };

  const fetchStudents = async () => {
    setLoading(true);
    try {
      const { data: registrations, error } = await supabase
        .from("course_registrations")
        .select("id, student_id")
        .eq("class_id", selectedClass);

      if (error) throw error;

      // Fetch student profiles separately
      const studentIds = registrations?.map(r => r.student_id) || [];
      const { data: profiles } = await supabase
        .from("profiles")
        .select("id, full_name")
        .in("id", studentIds);

      // Fetch existing results
      const { data: results } = await supabase
        .from("results")
        .select("*")
        .in("registration_id", registrations?.map(r => r.id) || []);

      const studentsData = registrations?.map((reg) => {
        const profile = profiles?.find(p => p.id === reg.student_id);
        const result = results?.find(r => r.registration_id === reg.id);
        return {
          registration_id: reg.id,
          student_id: reg.student_id,
          student_name: profile?.full_name || "Unknown",
          score: result?.score || null,
          grade: result?.grade || null
        };
      }) || [];

      setStudents(studentsData);
    } catch (error) {
      console.error("Error fetching students:", error);
      toast.error("Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  const calculateGrade = (score: number): string => {
    if (score >= 70) return "A";
    if (score >= 60) return "B";
    if (score >= 50) return "C";
    if (score >= 45) return "D";
    if (score >= 40) return "E";
    return "F";
  };

  const updateScore = (registrationId: string, score: string) => {
    const numScore = parseFloat(score);
    setStudents(students.map(s => 
      s.registration_id === registrationId 
        ? { 
            ...s, 
            score: isNaN(numScore) ? null : numScore,
            grade: isNaN(numScore) ? null : calculateGrade(numScore)
          }
        : s
    ));
  };

  const saveResults = async () => {
    setSaving(true);
    try {
      // Filter students with scores
      const validResults = students.filter(s => s.score !== null);

      if (validResults.length === 0) {
        toast.error("No scores to save");
        return;
      }

      for (const student of validResults) {
        const { data: existingResult } = await supabase
          .from("results")
          .select("id")
          .eq("registration_id", student.registration_id)
          .maybeSingle();

        if (existingResult) {
          await supabase
            .from("results")
            .update({
              score: student.score,
              grade: student.grade,
              entered_by: user.id
            })
            .eq("id", existingResult.id);
        } else {
          await supabase
            .from("results")
            .insert({
              registration_id: student.registration_id,
              score: student.score,
              grade: student.grade,
              entered_by: user.id
            });
        }
      }

      toast.success("Results saved successfully");
    } catch (error) {
      console.error("Error saving results:", error);
      toast.error("Failed to save results");
    } finally {
      setSaving(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <ClipboardList className="h-5 w-5" />
          Enter Results
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium">Select Class</label>
          <Select value={selectedClass} onValueChange={setSelectedClass}>
            <SelectTrigger>
              <SelectValue placeholder="Choose a class" />
            </SelectTrigger>
            <SelectContent>
              {classes.map((cls) => (
                <SelectItem key={cls.id} value={cls.id}>
                  {cls.courses.code} - {cls.courses.title}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {loading ? (
          <div className="flex items-center justify-center p-8">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : selectedClass && students.length > 0 ? (
          <>
            <div className="rounded-md border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Student Name</TableHead>
                    <TableHead>Score (0-100)</TableHead>
                    <TableHead>Grade</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {students.map((student) => (
                    <TableRow key={student.registration_id}>
                      <TableCell className="font-medium">{student.student_name}</TableCell>
                      <TableCell>
                        <Input
                          type="number"
                          min="0"
                          max="100"
                          value={student.score || ""}
                          onChange={(e) => updateScore(student.registration_id, e.target.value)}
                          className="w-24"
                        />
                      </TableCell>
                      <TableCell>
                        <span className={`font-bold ${student.grade && student.grade !== 'F' ? 'text-green-600' : 'text-red-600'}`}>
                          {student.grade || "-"}
                        </span>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
            <Button onClick={saveResults} disabled={saving} className="w-full">
              <Save className="h-4 w-4 mr-2" />
              {saving ? "Saving..." : "Save Results"}
            </Button>
          </>
        ) : selectedClass && students.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No students registered for this class
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
};

export default EnterResults;