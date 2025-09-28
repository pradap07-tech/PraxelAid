import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { IndianRupee, Calendar, MapPin, Phone, User, CreditCard, FileText } from "lucide-react";
import { format } from "date-fns";

const scamTypeMap = {
  "UPI_fraud": "UPI / Payment Fraud",
  "loan_app": "Loan App Scam",
  "job_scam": "Job / Employment Scam", 
  "romance_scam": "Romance / Dating Scam",
  "investment_fraud": "Investment Fraud",
  "other": "Other Scam"
};

export default function ReviewSubmit({ caseData, updateCaseData }) {
  return (
    <Card className="bg-white/80 backdrop-blur-sm shadow-lg border border-blue-200">
      <CardHeader>
        <CardTitle className="text-xl text-gray-900">
          Review Your Case / உங்கள் வழக்கை மதிப்பீடு செய்யவும்
        </CardTitle>
        <p className="text-gray-600">Please review all information before submitting</p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Case Summary */}
        <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
          <h3 className="font-semibold text-blue-800 mb-4">Case Summary / வழக்கு சுருக்கம்</h3>
          
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <Badge variant="secondary" className="bg-red-100 text-red-800">
                  {scamTypeMap[caseData.scam_type]}
                </Badge>
              </div>
              
              {caseData.incident_date && (
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-gray-500" />
                  <span className="text-gray-700">
                    {format(new Date(caseData.incident_date), "MMMM dd, yyyy")}
                  </span>
                </div>
              )}
              
              {caseData.amount_lost && (
                <div className="flex items-center gap-3">
                  <IndianRupee className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700 font-medium">
                    ₹{parseFloat(caseData.amount_lost).toLocaleString('en-IN')}
                  </span>
                </div>
              )}
              
              {caseData.location && (
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-gray-500" />
                  <span className="text-gray-700">{caseData.location}</span>
                </div>
              )}
            </div>

            <div className="space-y-4">
              {caseData.victim_name && (
                <div className="flex items-center gap-3">
                  <User className="w-5 h-5 text-gray-500" />
                  <span className="text-gray-700">{caseData.victim_name}</span>
                </div>
              )}
              
              {caseData.victim_phone && (
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-blue-600" />
                  <span className="text-gray-700">{caseData.victim_phone}</span>
                </div>
              )}
              
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-gray-500" />
                <span className="text-gray-700">
                  {caseData.evidence_urls.length} evidence files
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Description */}
        {caseData.description && (
          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">Incident Description:</h3>
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
              <p className="text-gray-700 whitespace-pre-wrap">{caseData.description}</p>
            </div>
          </div>
        )}

        {/* Suspect Information */}
        {(caseData.suspect_phone || caseData.suspect_upi || caseData.suspect_name) && (
          <div className="space-y-2">
            <h3 className="font-semibold text-gray-900">Suspect Information:</h3>
            <div className="bg-red-50 rounded-xl p-4 border border-red-200">
              <div className="space-y-2">
                {caseData.suspect_phone && (
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-red-600" />
                    <span className="text-red-800">Phone: {caseData.suspect_phone}</span>
                  </div>
                )}
                {caseData.suspect_upi && (
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-4 h-4 text-red-600" />
                    <span className="text-red-800">UPI: {caseData.suspect_upi}</span>
                  </div>
                )}
                {caseData.suspect_name && (
                  <div className="flex items-center gap-3">
                    <User className="w-4 h-4 text-red-600" />
                    <span className="text-red-800">Name: {caseData.suspect_name}</span>
                  </div>
                )}
                {caseData.suspect_bank && (
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-4 h-4 text-red-600" />
                    <span className="text-red-800">Bank: {caseData.suspect_bank}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Consent */}
        <div className="bg-yellow-50 rounded-xl p-6 border border-yellow-200">
          <div className="flex items-start space-x-3">
            <Checkbox
              id="consent"
              checked={caseData.consent_sharing}
              onCheckedChange={(checked) => updateCaseData('consent_sharing', checked)}
              className="mt-1"
            />
            <div className="space-y-2">
              <label
                htmlFor="consent"
                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
              >
                <p className="text-gray-900 mb-2">
                  I consent to sharing this case information with trusted partners (NGOs, police, banks) for assistance.
                </p>
                <p className="text-gray-600 text-sm">
                  நம்பகமான பங்குதாரர்களுடன் (NGO, காவல்துறை, வங்கிகள்) உதவிக்காக இந்த வழக்கு தகவலை பகிர்ந்து கொள்ள ஒப்புதல் அளிக்கிறேன்.
                </p>
              </label>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer */}
        <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
          <h3 className="font-semibold text-gray-900 mb-3">Important Legal Notice:</h3>
          <div className="text-sm text-gray-700 space-y-2">
            <p>
              • PraxelAid helps you document and report incidents. We do not perform investigations or recovery.
            </p>
            <p>
              • We do not support or endorse any illegal activities.
            </p>
            <p>
              • Providing false information may have legal consequences.
            </p>
            <p className="text-blue-700 font-medium mt-3">
              PraxelAid சம்பவங்களை ஆவணப்படுத்தவும் புகாரளிக்கவும் உதவுகிறது. நாங்கள் விசாரணை அல்லது மீட்பு செய்வதில்லை.
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}