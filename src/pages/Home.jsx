import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { FileText, ClipboardList, ArrowRight } from "lucide-react";

export default function Home() {
  const tools = [
    {
      title: "IQA Template Generator",
      description: "Generate Internal Quality Assurance checklists for assessment decisions",
      icon: FileText,
      page: "IQAGenerator",
      color: "from-blue-600 to-purple-600"
    },
    {
      title: "Assignment Feedback Generator",
      description: "Upload assignments and automatically generate detailed feedback with AI",
      icon: ClipboardList,
      page: "AssignmentFeedback",
      color: "from-green-600 to-blue-600"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 py-16">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Qualifi Tools
          </h1>
          <p className="text-xl text-gray-600">
            Streamline your assessment and quality assurance processes
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {tools.map((tool) => {
            const Icon = tool.icon;
            return (
              <Link key={tool.page} to={createPageUrl(tool.page)}>
                <Card className="h-full hover:shadow-2xl transition-all duration-300 cursor-pointer border-0 bg-white/80 backdrop-blur">
                  <CardHeader>
                    <div className={`w-16 h-16 bg-gradient-to-br ${tool.color} rounded-xl flex items-center justify-center mb-4 shadow-lg`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-2xl mb-2">{tool.title}</CardTitle>
                    <CardDescription className="text-base">{tool.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className={`flex items-center gap-2 text-base font-medium bg-gradient-to-r ${tool.color} bg-clip-text text-transparent`}>
                      Get Started
                      <ArrowRight className="w-5 h-5" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}