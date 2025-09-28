
import React, { useState } from "react";
import { Case } from "@/entities/Case";
import { WatchlistEntry } from "@/entities/WatchlistEntry";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowLeft, CheckCircle } from "lucide-react";
import Text from "../components/Text"; // Added import for Text component

import StepIndicator from "../components/report/StepIndicator";
import ScamTypeSelection from "..ScamTypeSelection.jsx";
import BasicDetails from "../components/report/BasicDetails";
import IncidentDetails from "../components/report/IncidentDetails";
import EvidenceUpload from "../components/report/EvidenceUpload";
import SuspectDetails from "../components/report/SuspectDetails";
import ReviewSubmit from "../components/report/ReviewSubmit";

const steps = [
  { id: 1, title: { en: "Scam Type", ta: "மோசடி வகை" } }, // Updated title to object
  { id: 2, title: { en: "Basic Info", ta: "அடிப்படை தகவல்" } }, // Updated title to object
  { id: 3, title: { en: "Details", ta: "விபரங்கள்" } }, // Updated title to object
  { id: 4, title: { en: "Evidence", ta: "ஆதாரம்" } }, // Updated title to object
  { id: 5, title: { en: "Suspect", ta: "சந்தேக நபர்" } }, // Updated title to object
  { id: 6, title: { en: "Review", ta: "மதிப்பீடு" } } // Updated title to object
];

export default function ReportCase() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [caseData, setCaseData] = useState({
    scam_type: "",
    victim_name: "",
    victim_phone: "",
    incident_date: "",
    amount_lost: "",
    description: "",
    suspect_phone: "",
    suspect_upi: "",
    suspect_name: "",
    suspect_bank: "",
    location: "",
    evidence_urls: [],
    consent_sharing: false,
    language: "english"
  });

  const updateCaseData = (field, value) => {
    setCaseData(prev => ({ ...prev, [field]: value }));
  };

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const submitCase = async () => {
    try {
      // Generate case number
      const caseNumber = `PRA-${Date.now().toString().slice(-5)}`;
      
      // Create the case
      const newCase = await Case.create({
        ...caseData,
        case_number: caseNumber,
        amount_lost: parseFloat(caseData.amount_lost) || 0,
        status: "submitted"
      });

      // Add to watchlist if suspect details provided
      if (caseData.suspect_phone || caseData.suspect_upi || caseData.suspect_name) {
        await WatchlistEntry.create({
          suspect_phone: caseData.suspect_phone,
          suspect_upi: caseData.suspect_upi,
          suspect_name: caseData.suspect_name,
          scam_type: caseData.scam_type,
          case_id: newCase.id,
          description: `${caseData.scam_type} - Amount: ₹${caseData.amount_lost}`
        });
      }

      // Navigate to success page
      navigate(createPageUrl(`CaseSuccess?caseId=${newCase.id}&caseNumber=${caseNumber}`));
    } catch (error) {
      console.error("Error submitting case:", error);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return <ScamTypeSelection caseData={caseData} updateCaseData={updateCaseData} />;
      case 2:
        return <BasicDetails caseData={caseData} updateCaseData={updateCaseData} />;
      case 3:
        return <IncidentDetails caseData={caseData} updateCaseData={updateCaseData} />;
      case 4:
        return <EvidenceUpload caseData={caseData} updateCaseData={updateCaseData} />;
      case 5:
        return <SuspectDetails caseData={caseData} updateCaseData={updateCaseData} />;
      case 6:
        return <ReviewSubmit caseData={caseData} updateCaseData={updateCaseData} />;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate(createPageUrl("Home"))}
            className="border-blue-200 hover:bg-blue-50"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
              <Text en="Report Scam Case" ta="மோசடி புகார்" /> {/* Used Text component */}
            </h1>
            <Text 
              en="We'll guide you through step by step"
              ta="நாங்கள் உங்களை படிப்படியாக வழிநடத்துவோம்"
              className="text-gray-600 mt-1"
            /> {/* Used Text component */}
          </div>
        </div>

        <StepIndicator steps={steps} currentStep={currentStep} />

        <div className="mt-8">
          {renderStep()}
        </div>

        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={prevStep}
            disabled={currentStep === 1}
            className="border-gray-300"
          >
            <Text en="Previous" ta="முந்தைய" /> {/* Used Text component */}
          </Button>
          
          {currentStep < steps.length ? (
            <Button 
              onClick={nextStep}
              disabled={!caseData.scam_type && currentStep === 1}
              className="bg-blue-600 hover:bg-blue-700"
            >
              <Text en="Next" ta="அடுத்து" /> {/* Used Text component */}
            </Button>
          ) : (
            <Button 
              onClick={submitCase}
              className="bg-green-600 hover:bg-green-700"
            >
              <CheckCircle className="w-4 h-4 mr-2" />
              <Text en="Submit Case" ta="சமர்பிக்கவும்" /> {/* Used Text component */}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
