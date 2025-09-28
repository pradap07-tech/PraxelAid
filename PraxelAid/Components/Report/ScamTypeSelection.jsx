import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Smartphone, Briefcase, Heart, TrendingUp, CreditCard, AlertCircle } from "lucide-react";

const scamTypes = [
  {
    id: "UPI_fraud",
    title: "UPI / Payment Fraud",
    tamil: "UPI / பணம் மோசடி",
    icon: Smartphone,
    description: "Fake UPI transactions, wrong QR codes",
    color: "bg-red-100 hover:bg-red-200 border-red-300"
  },
  {
    id: "loan_app",
    title: "Loan App Scam",
    tamil: "கடன் ஆப் மோசடி",
    icon: CreditCard,
    description: "Fake loan apps, high interest traps",
    color: "bg-orange-100 hover:bg-orange-200 border-orange-300"
  },
  {
    id: "job_scam",
    title: "Job / Employment Scam",
    tamil: "வேலை மோசடி",
    icon: Briefcase,
    description: "Fake job offers, advance fee fraud",
    color: "bg-blue-100 hover:bg-blue-200 border-blue-300"
  },
  {
    id: "romance_scam",
    title: "Romance / Dating Scam",
    tamil: "காதல் மோசடி",
    icon: Heart,
    description: "Fake profiles asking for money",
    color: "bg-pink-100 hover:bg-pink-200 border-pink-300"
  },
  {
    id: "investment_fraud",
    title: "Investment Fraud",
    tamil: "முதலீட்டு மோசடி",
    icon: TrendingUp,
    description: "Trading scams, crypto fraud",
    color: "bg-purple-100 hover:bg-purple-200 border-purple-300"
  },
  {
    id: "other",
    title: "Other Scam",
    tamil: "மற்ற மோசடி",
    icon: AlertCircle,
    description: "Other types of fraud",
    color: "bg-gray-100 hover:bg-gray-200 border-gray-300"
  }
];

export default function ScamTypeSelection({ caseData, updateCaseData }) {
  return (
    <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-blue-200">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900 mb-2">
          What type of scam happened?
        </h2>
        <p className="text-blue-600 font-medium">
          எந்த வகையான மோசடி நடந்தது?
        </p>
        <p className="text-gray-600 mt-2">Select the type that best matches your situation</p>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {scamTypes.map((type) => (
          <Card
            key={type.id}
            className={`cursor-pointer transition-all duration-200 border-2 ${
              caseData.scam_type === type.id
                ? 'border-blue-500 bg-blue-50 shadow-md'
                : `${type.color} border-2`
            }`}
            onClick={() => updateCaseData('scam_type', type.id)}
          >
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                  caseData.scam_type === type.id ? 'bg-blue-600' : 'bg-white/80'
                }`}>
                  <type.icon className={`w-6 h-6 ${
                    caseData.scam_type === type.id ? 'text-white' : 'text-gray-600'
                  }`} />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 mb-1">{type.title}</h3>
                  <p className="text-sm font-medium text-blue-600 mb-2">{type.tamil}</p>
                  <p className="text-sm text-gray-600">{type.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {caseData.scam_type && (
        <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
          <p className="text-sm text-blue-800">
            <strong>Selected:</strong> {scamTypes.find(t => t.id === caseData.scam_type)?.title}
          </p>
          <p className="text-sm text-blue-600 mt-1">
            தேர்ந்தெடுக்கப்பட்டது: {scamTypes.find(t => t.id === caseData.scam_type)?.tamil}
          </p>
        </div>
      )}
    </div>
  );
}