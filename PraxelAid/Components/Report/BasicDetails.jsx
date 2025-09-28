import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function BasicDetails({ caseData, updateCaseData }) {
  return (
    <Card className="bg-white/80 backdrop-blur-sm shadow-lg border border-blue-200">
      <CardHeader>
        <CardTitle className="text-xl text-gray-900">
          Basic Information / அடிப்படை தகவல்
        </CardTitle>
        <p className="text-gray-600">Tell us about yourself (optional for privacy)</p>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label htmlFor="victim_name" className="text-base font-medium">
              Your Name (Optional) / உங்கள் பெயர்
            </Label>
            <Input
              id="victim_name"
              value={caseData.victim_name}
              onChange={(e) => updateCaseData('victim_name', e.target.value)}
              placeholder="Enter your name / பெயரை உள்ளிடவும்"
              className="text-lg p-4 border-2 border-gray-200 focus:border-blue-500"
            />
            <p className="text-sm text-gray-500">You can leave this blank for privacy</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="victim_phone" className="text-base font-medium">
              Phone Number / தொலைபேசி எண்
            </Label>
            <Input
              id="victim_phone"
              value={caseData.victim_phone}
              onChange={(e) => updateCaseData('victim_phone', e.target.value)}
              placeholder="+91 9876543210"
              className="text-lg p-4 border-2 border-gray-200 focus:border-blue-500"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="incident_date" className="text-base font-medium">
              When did it happen? / எப்போது நடந்தது?
            </Label>
            <Input
              id="incident_date"
              type="date"
              value={caseData.incident_date}
              onChange={(e) => updateCaseData('incident_date', e.target.value)}
              className="text-lg p-4 border-2 border-gray-200 focus:border-blue-500"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="language" className="text-base font-medium">
              Preferred Language / மொழி
            </Label>
            <Select value={caseData.language} onValueChange={(value) => updateCaseData('language', value)}>
              <SelectTrigger className="text-lg p-4 border-2 border-gray-200">
                <SelectValue placeholder="Select language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tamil">Tamil / தமிழ்</SelectItem>
                <SelectItem value="english">English</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="location" className="text-base font-medium">
            Location (Optional) / இடம்
          </Label>
          <Input
            id="location"
            value={caseData.location}
            onChange={(e) => updateCaseData('location', e.target.value)}
            placeholder="City, State / நகரம், மாநிலம்"
            className="text-lg p-4 border-2 border-gray-200 focus:border-blue-500"
          />
          <p className="text-sm text-gray-500">This helps us connect you with local resources</p>
        </div>
      </CardContent>
    </Card>
  );
}