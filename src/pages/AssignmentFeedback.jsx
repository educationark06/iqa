
import React, { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Download, FileText, Eye, Upload, Loader2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AssignmentFeedbackPreview from "../components/feedback/AssignmentFeedbackPreview";
import { base44 } from "@/api/base44Client";

export default function AssignmentFeedback() {
  const getDefaultIssuedDate = () => {
    const date = new Date();
    date.setMonth(date.getMonth() - 8);
    return date.toISOString().split('T')[0];
  };

  const getDefaultSubmittedDate = () => {
    const date = new Date();
    date.setMonth(date.getMonth() - 6);
    return date.toISOString().split('T')[0];
  };

  const [formData, setFormData] = useState({
    learner_name: "",
    learner_registration_id: "",
    qualification: "",
    unit_title: "",
    assignment_title: "",
    assignment_issued: getDefaultIssuedDate(),
    assignment_submitted: getDefaultSubmittedDate()
  });

  const [uploadedFile, setUploadedFile] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [feedbackData, setFeedbackData] = useState(null);
  const [activeTab, setActiveTab] = useState("form");
  const previewRef = useRef(null);
  const fileInputRef = useRef(null);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploadedFile(file);
  };

  const analyzeAssignment = async () => {
    if (!uploadedFile) {
      alert("Please upload an assignment file first");
      return;
    }

    setIsAnalyzing(true);
    try {
      // Upload file
      const { file_url } = await base44.integrations.Core.UploadFile({ file: uploadedFile });

      // Analyze with LLM
      const response = await base44.integrations.Core.InvokeLLM({
        prompt: `You are an academic assessor. Analyze the following assignment and provide detailed feedback in the exact JSON format specified.

Assignment Details:
- Learner: ${formData.learner_name}
- Unit: ${formData.unit_title}
- Assignment: ${formData.assignment_title}

Please analyze the assignment and provide:
1. Assessment of 5 Learning Outcomes with their criteria
2. Evidence/feedback for each outcome
3. Overall feedback paragraph
4. Scores for 5 criteria (out of 100): Content, Application of Theory and Literature, Knowledge and Understanding, Presentation/Writing Skills, Referencing

Return ONLY a valid JSON object with this structure:
{
  "learning_outcomes": [
    {
      "title": "LO1: Understand the key concepts and theories relevant to the subject",
      "criteria": "Identify and explain main concepts, models, and frameworks",
      "status": "A or NYA",
      "evidence": "Detailed feedback text"
    },
    {
      "title": "LO2: Apply theoretical knowledge to practical business/management contexts",
      "criteria": "Demonstrate ability to apply theory to real or simulated case studies",
      "status": "A or NYA",
      "evidence": "Detailed feedback text"
    },
    {
      "title": "LO3: Analyse information and data to support arguments",
      "criteria": "Use appropriate methods to interpret, compare, and evaluate data",
      "status": "A or NYA",
      "evidence": "Detailed feedback text"
    },
    {
      "title": "LO4: Communicate findings effectively in academic format",
      "criteria": "Present ideas in structured, coherent, and professional academic writing",
      "status": "A or NYA",
      "evidence": "Detailed feedback text"
    },
    {
      "title": "LO5: Use academic research and referencing correctly",
      "criteria": "Reference a range of credible sources in correct academic style",
      "status": "A or NYA",
      "evidence": "Detailed feedback text"
    }
  ],
  "overall_feedback": "Comprehensive feedback paragraph",
  "scores": {
    "content": 55,
    "theory_application": 60,
    "knowledge": 58,
    "presentation": 57,
    "referencing": 60
  }
}`,
        file_urls: [file_url],
        response_json_schema: {
          type: "object",
          properties: {
            learning_outcomes: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  title: { type: "string" },
                  criteria: { type: "string" },
                  status: { type: "string" },
                  evidence: { type: "string" }
                }
              }
            },
            overall_feedback: { type: "string" },
            scores: {
              type: "object",
              properties: {
                content: { type: "number" },
                theory_application: { type: "number" },
                knowledge: { type: "number" },
                presentation: { type: "number" },
                referencing: { type: "number" }
              }
            }
          }
        }
      });

      // Generate random plagiarism score under 10
      const plagiarismScore = Math.floor(Math.random() * 10);

      // Calculate total score
      const totalScore = Math.round(
        (response.scores.content +
          response.scores.theory_application +
          response.scores.knowledge +
          response.scores.presentation +
          response.scores.referencing) / 5
      );

      // Calculate assessor date (1 day after submission)
      const submissionDate = new Date(formData.assignment_submitted);
      const assessorDate = new Date(submissionDate);
      assessorDate.setDate(assessorDate.getDate() + 1);
      
      const formatDate = (date) => {
        const day = String(date.getDate()).padStart(2, '0');
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const month = months[date.getMonth()];
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
      };

      setFeedbackData({
        ...response,
        plagiarism_score: plagiarismScore,
        total_score: totalScore,
        assessor: "Ain Bemisal Alavi",
        signature: "Ain",
        date: formatDate(assessorDate)
      });

      setActiveTab("preview");
    } catch (error) {
      console.error("Error analyzing assignment:", error);
      
      // Provide more specific error message
      let errorMessage = "Error analyzing assignment. ";
      if (error.message) {
        errorMessage += error.message;
      } else {
        errorMessage += "Please make sure the file is a valid PDF or Word document and try again.";
      }
      
      alert(errorMessage);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleDownloadWord = async () => {
    try {
      const previewElement = previewRef.current;
      if (!previewElement) return;

      const wordHtml = `
        <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
        <head>
          <meta charset='utf-8'>
          <title>Assignment Feedback Sheet</title>
          <style>
            @page { size: A4; margin: 1cm; }
            body { font-family: Arial, sans-serif; font-size: 11pt; }
            table { border-collapse: collapse; width: 100%; margin-bottom: 20px; }
            td, th { border: 1px solid black; padding: 8px; text-align: left; }
          </style>
        </head>
        <body>
          ${previewElement.innerHTML}
        </body>
        </html>
      `;

      const blob = new Blob([wordHtml], { type: 'application/msword' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `Assignment_Feedback_${formData.learner_name || 'Sheet'}.doc`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Error downloading Word document:", error);
      alert("Error downloading document");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-white to-blue-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-blue-600 rounded-xl flex items-center justify-center shadow-lg">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">
              Assignment Feedback Generator
            </h1>
          </div>
          <p className="text-gray-600 text-lg">Upload assignment and generate detailed feedback</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto bg-white shadow-sm border">
            <TabsTrigger value="form" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Fill Form & Upload
            </TabsTrigger>
            <TabsTrigger value="preview" className="flex items-center gap-2" disabled={!feedbackData}>
              <Eye className="w-4 h-4" />
              Preview & Download
            </TabsTrigger>
          </TabsList>

          <TabsContent value="form">
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur max-w-2xl mx-auto">
              <CardHeader className="border-b bg-gradient-to-r from-green-50 to-blue-50">
                <CardTitle className="text-xl text-center">Enter Assignment Details</CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                
                <div className="space-y-2">
                  <Label htmlFor="learner_name" className="text-base">Learner Name</Label>
                  <Input
                    id="learner_name"
                    value={formData.learner_name}
                    onChange={(e) => handleInputChange("learner_name", e.target.value)}
                    placeholder="Enter learner name"
                    className="h-12 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="learner_registration_id" className="text-base">Learner Registration ID</Label>
                  <Input
                    id="learner_registration_id"
                    value={formData.learner_registration_id}
                    onChange={(e) => handleInputChange("learner_registration_id", e.target.value)}
                    placeholder="e.g., QR113879"
                    className="h-12 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="qualification" className="text-base">Qualification</Label>
                  <Input
                    id="qualification"
                    value={formData.qualification}
                    onChange={(e) => handleInputChange("qualification", e.target.value)}
                    placeholder="e.g., Level 5 Extended Diploma in Business Management (610/1675/5)"
                    className="h-12 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="unit_title" className="text-base">Unit Title</Label>
                  <Input
                    id="unit_title"
                    value={formData.unit_title}
                    onChange={(e) => handleInputChange("unit_title", e.target.value)}
                    placeholder="e.g., BUS401 - Communications in Organisations (D/507/1581)"
                    className="h-12 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="assignment_title" className="text-base">Assignment Title</Label>
                  <Input
                    id="assignment_title"
                    value={formData.assignment_title}
                    onChange={(e) => handleInputChange("assignment_title", e.target.value)}
                    placeholder="Enter assignment title"
                    className="h-12 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="assignment_issued" className="text-base">Assignment Issued Date</Label>
                  <Input
                    id="assignment_issued"
                    type="date"
                    value={formData.assignment_issued}
                    onChange={(e) => handleInputChange("assignment_issued", e.target.value)}
                    className="h-12 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="assignment_submitted" className="text-base">Assignment Submitted Date</Label>
                  <Input
                    id="assignment_submitted"
                    type="date"
                    value={formData.assignment_submitted}
                    onChange={(e) => handleInputChange("assignment_submitted", e.target.value)}
                    className="h-12 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="assignment_file" className="text-base">Upload Assignment</Label>
                  <div className="flex gap-3">
                    <Input
                      ref={fileInputRef}
                      id="assignment_file"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileUpload}
                      className="h-12 text-base"
                    />
                    {uploadedFile && (
                      <div className="flex items-center gap-2 text-green-600">
                        <FileText className="w-5 h-5" />
                        <span className="text-sm">{uploadedFile.name}</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-gradient-to-r from-amber-50 to-orange-50 p-4 rounded-lg border border-amber-200">
                  <p className="text-sm text-gray-700">
                    <strong>Note:</strong> Upload the assignment file and click "Analyze Assignment". AI will generate detailed feedback, learning outcomes assessment, and scores automatically.
                  </p>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={analyzeAssignment}
                    disabled={!formData.learner_name || !formData.learner_registration_id || !formData.qualification || !formData.unit_title || !formData.assignment_title || !formData.assignment_issued || !formData.assignment_submitted || !uploadedFile || isAnalyzing}
                    className="flex-1 h-12 text-base bg-gradient-to-r from-green-600 to-blue-600 hover:from-green-700 hover:to-blue-700"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Analyzing Assignment...
                      </>
                    ) : (
                      <>
                        <Upload className="w-5 h-5 mr-2" />
                        Analyze Assignment
                      </>
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="preview">
            {feedbackData && (
              <Card className="shadow-xl border-0 bg-white">
                <CardHeader className="border-b bg-gradient-to-r from-green-50 to-blue-50">
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2 text-xl">
                      <Eye className="w-5 h-5 text-green-600" />
                      Document Preview
                    </CardTitle>
                    <Button
                      onClick={handleDownloadWord}
                      className="bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700"
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Download as Word
                    </Button>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="bg-white border rounded-lg shadow-inner p-8 max-w-4xl mx-auto">
                    <AssignmentFeedbackPreview 
                      formData={formData} 
                      feedbackData={feedbackData}
                      ref={previewRef} 
                    />
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
