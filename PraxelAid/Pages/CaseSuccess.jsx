
import React, { useState, useEffect } from "react";
import { Case } from "@/entities/Case";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Download, Share2, Home, FileText, Phone, MessageCircle } from "lucide-react";

export default function CaseSuccess() {
  const [caseData, setCaseData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  
  // Get URL parameters
  const urlParams = new URLSearchParams(window.location.search);
  const caseId = urlParams.get('caseId');
  const caseNumber = urlParams.get('caseNumber');

  useEffect(() => {
    const loadCase = async () => {
      try {
        const cases = await Case.list();
        const foundCase = cases.find(c => c.id === caseId);
        setCaseData(foundCase);
      } catch (error) {
        console.error("Error loading case:", error);
      }
      setIsLoading(false);
    };

    if (caseId) {
      loadCase();
    }
  }, [caseId]); // caseId is the only external dependency for this effect's logic

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 p-4 md:p-8 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Case Submitted Successfully!
          </h1>
          <p className="text-xl text-green-600 font-semibold">
            வழக்கு வெற்றிகரமாக சமர்பிக்கப்பட்டது!
          </p>
          <p className="text-gray-600 mt-4">
            Your case has been registered and a case number has been assigned.
          </p>
        </div>

        {/* Case Details */}
        <Card className="bg-white/80 backdrop-blur-sm shadow-lg border border-green-200 mb-8">
          <CardHeader className="bg-gradient-to-r from-green-50 to-blue-50">
            <CardTitle className="text-center">
              <div className="text-2xl font-bold text-gray-900">Case ID: {caseNumber}</div>
              <div className="text-lg text-green-600 mt-2">வழக்கு எண்: {caseNumber}</div>
            </CardTitle>
          </CardHeader>
          <CardContent className="p-8">
            {caseData && (
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Case Type:</h3>
                  <p className="text-gray-700 mb-4">{caseData.scam_type.replace('_', ' ')}</p>
                  
                  <h3 className="font-semibold text-gray-900 mb-2">Amount:</h3>
                  <p className="text-gray-700 font-medium">₹{caseData.amount_lost?.toLocaleString('en-IN')}</p>
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 mb-2">Status:</h3>
                  <p className="text-green-600 font-medium">Submitted</p>
                  
                  <h3 className="font-semibold text-gray-900 mb-2 mt-4">Evidence Files:</h3>
                  <p className="text-gray-700">{caseData.evidence_urls?.length || 0} files uploaded</p>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="bg-white/80 backdrop-blur-sm shadow-lg border border-blue-200 mb-8">
          <CardHeader>
            <CardTitle className="text-xl text-gray-900">
              Next Steps / அடுத்த நடவடிக்கைகள்
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4">
              <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-xl">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">1</div>
                <div>
                  <h3 className="font-semibold text-gray-900">Download FIR Template</h3>
                  <p className="text-gray-600 text-sm">Get a pre-filled complaint form to take to the police station</p>
                  <Button className="mt-2 bg-blue-600 hover:bg-blue-700" size="sm">
                    <Download className="w-4 h-4 mr-2" />
                    Download FIR
                  </Button>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-green-50 rounded-xl">
                <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center text-white font-bold text-sm">2</div>
                <div>
                  <h3 className="font-semibold text-gray-900">Contact Your Bank</h3>
                  <p className="text-gray-600 text-sm">Immediately call your bank to freeze transactions if money was transferred</p>
                  <div className="flex gap-2 mt-2">
                    <Button variant="outline" size="sm">
                      <Phone className="w-4 h-4 mr-2" />
                      Bank Templates
                    </Button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 bg-purple-50 rounded-xl">
                <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">3</div>
                <div>
                  <h3 className="font-semibold text-gray-900">Report to Cyber Crime</h3>
                  <p className="text-gray-600 text-sm">File a complaint with the cyber crime helpline</p>
                  <Button variant="outline" size="sm" className="mt-2">
                    <Phone className="w-4 h-4 mr-2" />
                    Call 1930
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to={createPageUrl("MyCases")}>
            <Button size="lg" variant="outline" className="w-full sm:w-auto">
              <FileText className="w-5 h-5 mr-3" />
              View My Cases / என் வழக்குகள்
            </Button>
          </Link>
          
          <Button 
            size="lg" 
            onClick={() => {
              const text = `I reported a scam case on PraxelAid. Case ID: ${caseNumber}. If you've been scammed, you can report it too.`;
              if (navigator.share) {
                navigator.share({
                  title: 'PraxelAid Case Report',
                  text: text,
                });
              } else {
                navigator.clipboard.writeText(text);
                alert('Share link copied to clipboard!');
              }
            }}
            className="w-full sm:w-auto bg-green-600 hover:bg-green-700"
          >
            <Share2 className="w-5 h-5 mr-3" />
            Share Case / வழக்கை பகிரவும்
          </Button>

          <Link to={createPageUrl("Home")}>
            <Button size="lg" variant="outline" className="w-full sm:w-auto">
              <Home className="w-5 h-5 mr-3" />
              Go Home / முகப்புக்கு செல்ல
            </Button>
          </Link>
        </div>

        {/* Help Information */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-2xl p-8 text-center">
          <h3 className="text-xl font-bold mb-4">Need More Help? / மேலும் உதவி தேவையா?</h3>
          <p className="mb-6">
            If you need immediate assistance or have questions about your case, contact our support.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="lg">
              <MessageCircle className="w-5 h-5 mr-3" />
              Chat Support
            </Button>
            <Button variant="secondary" size="lg">
              <Phone className="w-5 h-5 mr-3" />
              Call 1930 (Cyber Crime)
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
