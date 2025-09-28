import React, { useState, useEffect } from "react";
import { Case } from "@/entities/Case";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Calendar, IndianRupee, Eye, Download, Plus } from "lucide-react";
import { format } from "date-fns";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";

const scamTypeMap = {
  "UPI_fraud": "UPI Fraud",
  "loan_app": "Loan App Scam",
  "job_scam": "Job Scam", 
  "romance_scam": "Romance Scam",
  "investment_fraud": "Investment Fraud",
  "other": "Other"
};

const statusColors = {
  "draft": "bg-gray-100 text-gray-800",
  "submitted": "bg-blue-100 text-blue-800",
  "police_filed": "bg-purple-100 text-purple-800",
  "resolved": "bg-green-100 text-green-800"
};

export default function MyCases() {
  const [cases, setCases] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedCase, setSelectedCase] = useState(null);

  useEffect(() => {
    loadCases();
  }, []);

  const loadCases = async () => {
    try {
      const fetchedCases = await Case.list('-created_date');
      setCases(fetchedCases);
    } catch (error) {
      console.error("Error loading cases:", error);
    }
    setIsLoading(false);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 p-4 md:p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Cases</h1>
            <p className="text-xl text-blue-600 font-medium">என் வழக்குகள்</p>
            <p className="text-gray-600 mt-1">Manage and track your reported scam cases</p>
          </div>
          <Link to={createPageUrl("ReportCase")}>
            <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-5 h-5 mr-2" />
              New Case / புதிய வழக்கு
            </Button>
          </Link>
        </div>

        {cases.length === 0 ? (
          <Card className="bg-white/80 backdrop-blur-sm shadow-lg border border-blue-200">
            <CardContent className="text-center py-16">
              <FileText className="w-16 h-16 text-gray-400 mx-auto mb-6" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No Cases Yet</h3>
              <p className="text-gray-600 mb-6">You haven't reported any scam cases yet.</p>
              <p className="text-blue-600 font-medium mb-6">இன்னும் எந்த வழக்கும் பதிவு செய்யப்படவில்லை.</p>
              <Link to={createPageUrl("ReportCase")}>
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <Plus className="w-5 h-5 mr-2" />
                  Report Your First Case
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-6">
            {cases.map((caseItem) => (
              <Card key={caseItem.id} className="bg-white/80 backdrop-blur-sm shadow-lg border border-blue-200 hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg font-bold text-gray-900 mb-2">
                        Case #{caseItem.case_number}
                      </CardTitle>
                      <div className="flex flex-wrap items-center gap-3">
                        <Badge variant="secondary" className="bg-red-100 text-red-800">
                          {scamTypeMap[caseItem.scam_type] || caseItem.scam_type}
                        </Badge>
                        <Badge className={statusColors[caseItem.status]}>
                          {caseItem.status.replace('_', ' ')}
                        </Badge>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button 
                        variant="outline" 
                        size="sm"
                        onClick={() => setSelectedCase(selectedCase === caseItem.id ? null : caseItem.id)}
                      >
                        <Eye className="w-4 h-4 mr-2" />
                        {selectedCase === caseItem.id ? 'Hide' : 'View'}
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        FIR
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4 mb-4">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-500" />
                      <span className="text-sm text-gray-600">
                        {format(new Date(caseItem.incident_date), "MMM dd, yyyy")}
                      </span>
                    </div>
                    
                    {caseItem.amount_lost > 0 && (
                      <div className="flex items-center gap-2">
                        <IndianRupee className="w-4 h-4 text-green-600" />
                        <span className="text-sm font-medium text-gray-900">
                          ₹{caseItem.amount_lost.toLocaleString('en-IN')}
                        </span>
                      </div>
                    )}
                    
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-blue-600" />
                      <span className="text-sm text-gray-600">
                        {caseItem.evidence_urls?.length || 0} evidence files
                      </span>
                    </div>
                  </div>

                  {selectedCase === caseItem.id && (
                    <div className="mt-6 p-4 bg-gray-50 rounded-xl border">
                      <h4 className="font-semibold text-gray-900 mb-2">Description:</h4>
                      <p className="text-gray-700 text-sm mb-4 whitespace-pre-wrap">
                        {caseItem.description}
                      </p>
                      
                      {(caseItem.suspect_phone || caseItem.suspect_upi || caseItem.suspect_name) && (
                        <div>
                          <h4 className="font-semibold text-gray-900 mb-2">Suspect Information:</h4>
                          <div className="space-y-1 text-sm">
                            {caseItem.suspect_phone && (
                              <p className="text-gray-700">Phone: {caseItem.suspect_phone}</p>
                            )}
                            {caseItem.suspect_upi && (
                              <p className="text-gray-700">UPI: {caseItem.suspect_upi}</p>
                            )}
                            {caseItem.suspect_name && (
                              <p className="text-gray-700">Name: {caseItem.suspect_name}</p>
                            )}
                          </div>
                        </div>
                      )}
                      
                      {caseItem.evidence_urls && caseItem.evidence_urls.length > 0 && (
                        <div className="mt-4">
                          <h4 className="font-semibold text-gray-900 mb-2">Evidence Files:</h4>
                          <div className="flex flex-wrap gap-2">
                            {caseItem.evidence_urls.map((url, index) => (
                              <a
                                key={index}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-sm text-blue-600 hover:text-blue-800 underline"
                              >
                                Evidence {index + 1}
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}