import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { AlertTriangle, User, Phone, CreditCard, Building } from "lucide-react";

export default function SuspectDetails({ caseData, updateCaseData }) {
  return (
    <Card className="bg-white/80 backdrop-blur-sm shadow-lg border border-blue-200">
      <CardHeader>
        <CardTitle className="text-xl text-gray-900 flex items-center gap-3">
          <User className="w-6 h-6 text-red-600" />
          Suspect Details / சந்தேக நபர் விபரங்கள்
        </CardTitle>
        <p className="text-gray-600">Information about the person who scammed you</p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="bg-red-50 rounded-xl p-4 border border-red-200">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-red-800 mb-1">
                Important / முக்கியம்
              </p>
              <p className="text-sm text-red-700">
                Only provide information you are certain about. False information can harm innocent people.
              </p>
              <p className="text-sm text-red-600 mt-1">
                உறுதியான தகவல்களை மட்டும் வழங்கவும். தவறான தகவல் நிரபராதிகளுக்கு தீங்கு விளைவிக்கும்.
              </p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="suspect_phone" className="text-base font-medium flex items-center gap-2">
              <Phone className="w-4 h-4 text-blue-600" />
              Phone Number / தொலைபேசி எண்
            </Label>
            <Input
              id="suspect_phone"
              value={caseData.suspect_phone}
              onChange={(e) => updateCaseData('suspect_phone', e.target.value)}
              placeholder="+91 9876543210"
              className="text-lg p-4 border-2 border-gray-200 focus:border-blue-500"
            />
            <p className="text-sm text-gray-500">The phone number they used to contact you</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="suspect_name" className="text-base font-medium flex items-center gap-2">
              <User className="w-4 h-4 text-purple-600" />
              Name / பெயர்
            </Label>
            <Input
              id="suspect_name"
              value={caseData.suspect_name}
              onChange={(e) => updateCaseData('suspect_name', e.target.value)}
              placeholder="Name they used"
              className="text-lg p-4 border-2 border-gray-200 focus:border-blue-500"
            />
            <p className="text-sm text-gray-500">The name they told you (might be fake)</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="suspect_upi" className="text-base font-medium flex items-center gap-2">
              <CreditCard className="w-4 h-4 text-green-600" />
              UPI ID / UPI அடையாளம்
            </Label>
            <Input
              id="suspect_upi"
              value={caseData.suspect_upi}
              onChange={(e) => updateCaseData('suspect_upi', e.target.value)}
              placeholder="name@paytm or phone@paytm"
              className="text-lg p-4 border-2 border-gray-200 focus:border-blue-500"
            />
            <p className="text-sm text-gray-500">UPI ID where you sent money</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="suspect_bank" className="text-base font-medium flex items-center gap-2">
              <Building className="w-4 h-4 text-orange-600" />
              Bank Details / வங்கி விபரங்கள்
            </Label>
            <Input
              id="suspect_bank"
              value={caseData.suspect_bank}
              onChange={(e) => updateCaseData('suspect_bank', e.target.value)}
              placeholder="Bank name, account number if known"
              className="text-lg p-4 border-2 border-gray-200 focus:border-blue-500"
            />
            <p className="text-sm text-gray-500">Bank account details if you transferred money</p>
          </div>
        </div>

        <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
          <h3 className="font-medium text-blue-800 mb-2">Tips for finding this information:</h3>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Check your UPI transaction history</li>
            <li>• Look at call logs for phone numbers</li>
            <li>• Check bank statements for account details</li>
            <li>• Review chat conversations for names</li>
          </ul>
          <p className="text-sm text-blue-600 mt-2 font-medium">
            இந்த தகவல்களை கண்டறிய உதவும் குறிப்புகள்
          </p>
        </div>
      </CardContent>
    </Card>
  );
}