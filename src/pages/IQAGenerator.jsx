
import React, { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Download, FileText, Eye } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import IQAPreview from "../components/iqa/IQAPreview";

export default function IQAGenerator() {
  const [formData, setFormData] = useState({
    qualification_title_qan: "",
    unit_number: "",
    unit_title: "",
    assignment_title: "",
    learner_name: "",
    assessor_name: "",
    iqa_name: "", // Added iqa_name field
    lead_iqa_name: "", // Added lead_iqa_name field
    marks: "",
    date: ""
  });

  const [activeTab, setActiveTab] = useState("form");
  const previewRef = useRef(null);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const formatDate = (date) => {
    const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                    'July', 'August', 'September', 'October', 'November', 'December'];
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = months[d.getMonth()];
    const year = d.getFullYear();
    return `${day}-${month}-${year}`;
  };

  const calculateSignatureDates = (userDate) => {
    if (!userDate) return { assessor: "", iqa: "", leadIqa: "" };

    const baseDate = new Date(userDate);

    // Assessor: 1 month 6 days ago
    const assessorDate = new Date(baseDate);
    assessorDate.setMonth(assessorDate.getMonth() - 1);
    assessorDate.setDate(assessorDate.getDate() - 6);

    // IQA: 1 month 3 days ago
    const iqaDate = new Date(baseDate);
    iqaDate.setMonth(iqaDate.getMonth() - 1);
    iqaDate.setDate(iqaDate.getDate() - 3);

    // Lead IQA: 1 month ago
    const leadIqaDate = new Date(baseDate);
    leadIqaDate.setMonth(leadIqaDate.getMonth() - 1);

    return {
      assessor: formatDate(assessorDate),
      iqa: formatDate(iqaDate),
      leadIqa: formatDate(leadIqaDate)
    };
  };

  const getFullFormData = () => {
    const signatureDates = calculateSignatureDates(formData.date);

    return {
      qualification_title_qan: formData.qualification_title_qan,
      unit_number_title: formData.unit_number && formData.unit_title 
        ? `${formData.unit_number} - ${formData.unit_title}`
        : formData.unit_number || formData.unit_title || "",
      assignment_title: formData.assignment_title,
      exam_questions: "",
      exam_duration: "",
      exam_mark: "",
      learner_names: formData.learner_name,
      assessor_marker: formData.assessor_name,
      internal_quality_assurer: formData.iqa_name, // Updated to use formData.iqa_name
      pass_percentage: formData.marks && parseFloat(formData.marks) >= 40 && parseFloat(formData.marks) < 60 ? formData.marks : "",
      merit_percentage: formData.marks && parseFloat(formData.marks) >= 60 && parseFloat(formData.marks) < 70 ? formData.marks : "",
      distinction_percentage: formData.marks && parseFloat(formData.marks) >= 70 ? formData.marks : "",
      pass_fail_percentage: formData.marks || "",
      criteria_match: "Y",
      grade_justified: "Y",
      assessed_accurately: "Yes",
      work_own: "Y",
      declaration_signed: "Y",
      feedback_quality: "Y",
      comments: "",
      amendment_needed: "NO",
      assessor_signature: formData.assessor_name,
      assessor_date: signatureDates.assessor,
      iqa_signature: formData.iqa_name, // Updated to use formData.iqa_name
      iqa_date: signatureDates.iqa,
      lead_iqa_signature: formData.lead_iqa_name, // Updated to use formData.lead_iqa_name
      lead_iqa_date: signatureDates.leadIqa,
      remedial_action: "",
      remedial_assessor_signature: "",
      remedial_assessor_date: "",
      remedial_iqa_signature: "",
      remedial_iqa_date: "",
      remedial_lead_iqa_signature: "",
      remedial_lead_iqa_date: "",
      eqa_comments: "",
      eqa_name: "",
      eqa_date: "",
      eqa_signature: ""
    };
  };

  const handleDownloadWord = async () => {
    try {
      const previewElement = previewRef.current;
      if (!previewElement) return;

      const wordHtml = `
        <html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
        <head>
          <meta charset='utf-8'>
          <title>IQA Report</title>
          <style>
            @page { size: A4; margin: 1cm; }
            body { font-family: Arial, sans-serif; font-size: 11pt; }
            table { border-collapse: collapse; width: 100%; margin-bottom: 20px; }
            td, th { border: 1px solid black; padding: 8px; text-align: left; }
            .header-logo { text-align: right; margin-bottom: 20px; }
            .title { text-align: center; font-size: 14pt; font-weight: bold; margin: 20px 0; }
            .gray-bg { background-color: #f0f0f0; }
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
      link.download = `IQA_Report_${formData.unit_number || 'Template'}.doc`;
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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              IQA Template Generator
            </h1>
          </div>
          <p className="text-gray-600 text-lg">Internal Quality Assurance Checklist – Assessment Decisions</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-2 max-w-md mx-auto bg-white shadow-sm border">
            <TabsTrigger value="form" className="flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Fill Form
            </TabsTrigger>
            <TabsTrigger value="preview" className="flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Preview & Download
            </TabsTrigger>
          </TabsList>

          <TabsContent value="form">
            <Card className="shadow-xl border-0 bg-white/80 backdrop-blur max-w-2xl mx-auto">
              <CardHeader className="border-b bg-gradient-to-r from-blue-50 to-purple-50">
                <CardTitle className="text-xl text-center">Enter Assessment Details</CardTitle>
              </CardHeader>
              <CardContent className="p-8 space-y-6">
                
                <div className="space-y-2">
                  <Label htmlFor="qualification_title_qan" className="text-base">Qualification Title and QAN</Label>
                  <Input
                    id="qualification_title_qan"
                    value={formData.qualification_title_qan}
                    onChange={(e) => handleInputChange("qualification_title_qan", e.target.value)}
                    placeholder="Enter qualification title and QAN"
                    className="h-12 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="unit_number" className="text-base">Unit Number</Label>
                  <Input
                    id="unit_number"
                    value={formData.unit_number}
                    onChange={(e) => handleInputChange("unit_number", e.target.value)}
                    placeholder="e.g., Unit 1"
                    className="h-12 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="unit_title" className="text-base">Unit Title</Label>
                  <Input
                    id="unit_title"
                    value={formData.unit_title}
                    onChange={(e) => handleInputChange("unit_title", e.target.value)}
                    placeholder="Enter unit title"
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
                  <Label htmlFor="learner_name" className="text-base">Name of Learner/s</Label>
                  <Input
                    id="learner_name"
                    value={formData.learner_name}
                    onChange={(e) => handleInputChange("learner_name", e.target.value)}
                    placeholder="Enter learner name(s)"
                    className="h-12 text-base"
                  />
                </div>

                {/* New Assessor Name Input Field */}
                <div className="space-y-2">
                  <Label htmlFor="assessor_name" className="text-base">Assessor Name</Label>
                  <Input
                    id="assessor_name"
                    value={formData.assessor_name}
                    onChange={(e) => handleInputChange("assessor_name", e.target.value)}
                    placeholder="Enter assessor name"
                    className="h-12 text-base"
                  />
                </div>

                {/* New IQA Name Input Field */}
                <div className="space-y-2">
                  <Label htmlFor="iqa_name" className="text-base">Internal Quality Assurer Name</Label>
                  <Input
                    id="iqa_name"
                    value={formData.iqa_name}
                    onChange={(e) => handleInputChange("iqa_name", e.target.value)}
                    placeholder="Enter IQA name"
                    className="h-12 text-base"
                  />
                </div>

                {/* New Lead IQA Name Input Field */}
                <div className="space-y-2">
                  <Label htmlFor="lead_iqa_name" className="text-base">Lead Internal Quality Assurer Name</Label>
                  <Input
                    id="lead_iqa_name"
                    value={formData.lead_iqa_name}
                    onChange={(e) => handleInputChange("lead_iqa_name", e.target.value)}
                    placeholder="Enter Lead IQA name"
                    className="h-12 text-base"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="marks" className="text-base">Marks (%)</Label>
                  <Input
                    id="marks"
                    type="number"
                    min="0"
                    max="100"
                    value={formData.marks}
                    onChange={(e) => handleInputChange("marks", e.target.value)}
                    placeholder="e.g., 75"
                    className="h-12 text-base"
                  />
                  {formData.marks && (
                    <div className="mt-2 p-3 bg-blue-50 rounded-lg border-l-4 border-blue-600">
                      <p className="text-sm font-medium text-gray-700">
                        Grade: <span className="text-lg font-bold text-blue-600">
                          {parseFloat(formData.marks) >= 70 ? "Distinction" : 
                           parseFloat(formData.marks) >= 60 ? "Merit" : 
                           parseFloat(formData.marks) >= 40 ? "Pass" : "Fail"}
                        </span>
                      </p>
                    </div>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="date" className="text-base">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleInputChange("date", e.target.value)}
                    className="h-12 text-base"
                  />
                </div>

                <div className="bg-gradient-to-r from-green-50 to-teal-50 p-4 rounded-lg border border-green-200">
                  <p className="text-sm text-gray-700">
                    <strong>Note:</strong> All checklist items will be marked as "Yes".
                  </p>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={() => setActiveTab("preview")}
                    // Updated disabled condition to include new IQA fields
                    disabled={!formData.qualification_title_qan || !formData.unit_number || !formData.unit_title || !formData.assignment_title || !formData.learner_name || !formData.assessor_name || !formData.iqa_name || !formData.lead_iqa_name || !formData.marks || !formData.date}
                    className="flex-1 h-12 text-base bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                  >
                    <Eye className="w-5 h-5 mr-2" />
                    Preview & Download
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="preview">
            <Card className="shadow-xl border-0 bg-white">
              <CardHeader className="border-b bg-gradient-to-r from-blue-50 to-purple-50">
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2 text-xl">
                    <Eye className="w-5 h-5 text-blue-600" />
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
                  <IQAPreview formData={getFullFormData()} ref={previewRef} />
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
