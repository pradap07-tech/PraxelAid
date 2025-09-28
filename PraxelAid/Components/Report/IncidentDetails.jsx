import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { IndianRupee } from "lucide-react";

export default function IncidentDetails({ caseData, updateCaseData }) {
  return (
    <Card className="bg-white/80 backdrop-blur-sm shadow-lg border border-blue-200">
      <CardHeader>
        <CardTitle className="text-xl text-gray-900">
          Incident Details / சம்பவ விபரங்கள்
        </CardTitle>
        <p className="text-gray-600">Tell us what happened in detail</p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
          <Label htmlFor="amount_lost" className="text-base font-medium flex items-center gap-2">
            <IndianRupee className="w-5 h-5 text-green-600" />
            Amount Lost / இழந்த தொகை
          </Label>
          <div className="relative">
            <Input
              id="amount_lost"
              type="number"
              value={caseData.amount_lost}
              onChange={(e) => updateCaseData('amount_lost', e.target.value)}
              placeholder="0"
              className="text-lg p-4 pl-12 border-2 border-gray-200 focus:border-blue-500"
            />
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2">
              <span className="text-gray-500 text-lg">₹</span>
            </div>
          </div>
          <p className="text-sm text-gray-500">Enter the total amount you lost or were asked to pay</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="description" className="text-base font-medium">
            What Happened? / என்ன நடந்தது?
          </Label>
          <Textarea
            id="description"
            value={caseData.description}
            onChange={(e) => updateCaseData('description', e.target.value)}
            placeholder="Please describe the incident in detail... / சம்பவத்தை விரிவாக விவரிக்கவும்..."
            className="min-h-40 text-base p-4 border-2 border-gray-200 focus:border-blue-500"
            rows={8}
          />
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
            <p className="text-sm font-medium text-blue-800 mb-2">
              Include these details if possible:
            </p>
            <ul className="text-sm text-blue-700 space-y-1">
              <li>• How did the scammer first contact you?</li>
              <li>• What did they ask you to do?</li>
              <li>• How did you send the money? (UPI, bank transfer, etc.)</li>
              <li>• What happened after you sent the money?</li>
            </ul>
            <p className="text-sm text-blue-600 mt-2 font-medium">
              சாத்தியமானால் இந்த விபரங்களை சேர்க்கவும்
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}