import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { FileText, Loader2, Download } from "lucide-react";
import { User } from "@supabase/supabase-js";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

interface ViewResultsProps {
  user: User;
}

interface ResultData {
  course_code: string;
  course_title: string;
  credit_hours: number;
  score: number | null;
  grade: string | null;
  term: string;
}

const ViewResults = ({ user }: ViewResultsProps) => {
  const [results, setResults] = useState<ResultData[]>([]);
  const [loading, setLoading] = useState(true);
  const [gpa, setGpa] = useState<number>(0);
  const [totalCredits, setTotalCredits] = useState<number>(0);

  useEffect(() => {
    fetchResults();
  }, [user]);

  const fetchResults = async () => {
    try {
      const { data: registrations, error } = await supabase
        .from("course_registrations")
        .select(`
          id,
          class_id,
          classes (
            courses (code, title, credit_hours),
            academic_terms (name)
          )
        `)
        .eq("student_id", user.id);

      if (error) throw error;

      // Fetch results
      const { data: resultsData } = await supabase
        .from("results")
        .select("*")
        .in("registration_id", registrations?.map(r => r.id) || []);

      const resultsWithDetails = registrations?.map((reg: any) => {
        const result = resultsData?.find(r => r.registration_id === reg.id);
        return {
          course_code: reg.classes.courses.code,
          course_title: reg.classes.courses.title,
          credit_hours: reg.classes.courses.credit_hours,
          score: result?.score || null,
          grade: result?.grade || null,
          term: reg.classes.academic_terms.name
        };
      }) || [];

      setResults(resultsWithDetails);

      // Calculate GPA
      const gradePoints: Record<string, number> = {
        'A': 5.0, 'B': 4.0, 'C': 3.0, 'D': 2.0, 'E': 1.0, 'F': 0.0
      };

      let totalPoints = 0;
      let totalCreditHours = 0;

      resultsWithDetails.forEach(result => {
        if (result.grade && gradePoints[result.grade] !== undefined) {
          totalPoints += gradePoints[result.grade] * result.credit_hours;
          totalCreditHours += result.credit_hours;
        }
      });

      setTotalCredits(totalCreditHours);
      setGpa(totalCreditHours > 0 ? totalPoints / totalCreditHours : 0);
    } catch (error) {
      console.error("Error fetching results:", error);
      toast.error("Failed to load results");
    } finally {
      setLoading(false);
    }
  };

  const getGradeColor = (grade: string | null) => {
    if (!grade) return "secondary";
    if (grade === "A" || grade === "B") return "default";
    if (grade === "C" || grade === "D") return "secondary";
    return "destructive";
  };

  const downloadTranscript = async () => {
    try {
      // Fetch student profile
      const { data: profile } = await supabase
        .from("profiles")
        .select("full_name, email, registration_number")
        .eq("id", user.id)
        .single();

      const doc = new jsPDF();
      
      // Header
      doc.setFontSize(20);
      doc.setFont("helvetica", "bold");
      doc.text("Federal Polytechnic Bali", 105, 20, { align: "center" });
      
      doc.setFontSize(16);
      doc.text("Academic Transcript", 105, 30, { align: "center" });
      
      // Student Information
      doc.setFontSize(11);
      doc.setFont("helvetica", "normal");
      doc.text(`Student Name: ${profile?.full_name || "N/A"}`, 20, 45);
      doc.text(`Registration Number: ${profile?.registration_number || "N/A"}`, 20, 52);
      doc.text(`Email: ${profile?.email || "N/A"}`, 20, 59);
      doc.text(`Date: ${new Date().toLocaleDateString()}`, 20, 66);
      
      // Academic Summary
      doc.setFont("helvetica", "bold");
      doc.text(`GPA: ${gpa.toFixed(2)} / 5.0`, 20, 77);
      doc.text(`Total Credits: ${totalCredits}`, 20, 84);
      
      // Group results by term for PDF
      const resultsByTerm = results.reduce((acc, result) => {
        if (!acc[result.term]) {
          acc[result.term] = [];
        }
        acc[result.term].push(result);
        return acc;
      }, {} as Record<string, ResultData[]>);
      
      let currentY = 92;
      
      // Generate tables grouped by term
      Object.entries(resultsByTerm).forEach(([term, termResults], index) => {
        // Add term header
        if (index > 0) {
          currentY += 10; // Add spacing between terms
        }
        
        doc.setFontSize(12);
        doc.setFont("helvetica", "bold");
        doc.text(term, 20, currentY);
        currentY += 7;
        
        const tableData = termResults.map(result => [
          result.course_code,
          result.course_title,
          result.credit_hours.toString(),
          result.score !== null ? result.score.toString() : "-",
          result.grade || "Pending"
        ]);
        
        autoTable(doc, {
          head: [["Course Code", "Course Title", "Credits", "Score", "Grade"]],
          body: tableData,
          startY: currentY,
          theme: "grid",
          headStyles: {
            fillColor: [59, 130, 246],
            textColor: 255,
            fontStyle: "bold"
          },
          styles: {
            fontSize: 9,
            cellPadding: 3
          },
          columnStyles: {
            0: { cellWidth: 30 },
            1: { cellWidth: 80 },
            2: { cellWidth: 25 },
            3: { cellWidth: 25 },
            4: { cellWidth: 20 }
          }
        });
        
        currentY = (doc as any).lastAutoTable.finalY + 5;
      });
      
      // Footer
      const pageCount = (doc as any).internal.getNumberOfPages();
      const pageHeight = doc.internal.pageSize.height;
      
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        
        // Footer line
        doc.setDrawColor(200, 200, 200);
        doc.line(20, pageHeight - 25, 190, pageHeight - 25);
        
        // Institution name
        doc.setFontSize(8);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(100, 100, 100);
        doc.text("Federal Polytechnic Bali", 20, pageHeight - 18);
        
        // Date generated
        doc.text(
          `Generated: ${new Date().toLocaleDateString()}`,
          105,
          pageHeight - 18,
          { align: "center" }
        );
        
        // Page number
        doc.setFont("helvetica", "italic");
        doc.text(
          `Page ${i} of ${pageCount}`,
          190,
          pageHeight - 18,
          { align: "right" }
        );
        
        // Verification text
        doc.setFontSize(7);
        doc.text(
          "This is an official computer-generated transcript",
          105,
          pageHeight - 12,
          { align: "center" }
        );
      }
      
      // Save PDF
      doc.save(`transcript_${profile?.full_name?.replace(/\s/g, "_")}_${new Date().toISOString().split("T")[0]}.pdf`);
      toast.success("Transcript downloaded successfully");
    } catch (error) {
      console.error("Error generating transcript:", error);
      toast.error("Failed to generate transcript");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // Group results by term
  const resultsByTerm = results.reduce((acc, result) => {
    if (!acc[result.term]) {
      acc[result.term] = [];
    }
    acc[result.term].push(result);
    return acc;
  }, {} as Record<string, ResultData[]>);

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-2 gap-4">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Current GPA</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-primary">
              {gpa.toFixed(2)}
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              Out of 5.0
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Total Credits</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-4xl font-bold text-secondary">
              {totalCredits}
            </div>
            <p className="text-sm text-muted-foreground mt-2">
              Credit hours completed
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Academic Results
            </CardTitle>
            <Button
              onClick={downloadTranscript}
              disabled={results.length === 0}
              variant="outline"
              size="sm"
            >
              <Download className="h-4 w-4 mr-2" />
              Download Transcript
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          {results.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              No results available yet
            </div>
          ) : (
            <div className="space-y-6">
              {Object.entries(resultsByTerm).map(([term, termResults]) => (
                <div key={term} className="space-y-3">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-1 bg-primary rounded-full" />
                    <h3 className="text-lg font-semibold">{term}</h3>
                  </div>
                  <div className="rounded-md border">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Course Code</TableHead>
                          <TableHead>Course Title</TableHead>
                          <TableHead>Credits</TableHead>
                          <TableHead>Score</TableHead>
                          <TableHead>Grade</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {termResults.map((result, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{result.course_code}</TableCell>
                            <TableCell>{result.course_title}</TableCell>
                            <TableCell>{result.credit_hours}</TableCell>
                            <TableCell>{result.score !== null ? result.score : "-"}</TableCell>
                            <TableCell>
                              {result.grade ? (
                                <Badge variant={getGradeColor(result.grade) as any}>
                                  {result.grade}
                                </Badge>
                              ) : (
                                <Badge variant="outline">Pending</Badge>
                              )}
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default ViewResults;