import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { UploadFile } from "@/integrations/Core";
import { Camera, Upload, FileText, Image, Trash2 } from "lucide-react";

export default function EvidenceUpload({ caseData, updateCaseData }) {
  const [uploading, setUploading] = useState(false);

  const handleFileUpload = async (file) => {
    setUploading(true);
    try {
      const { file_url } = await UploadFile({ file });
      const newUrls = [...caseData.evidence_urls, file_url];
      updateCaseData('evidence_urls', newUrls);
    } catch (error) {
      console.error("Error uploading file:", error);
    }
    setUploading(false);
  };

  const handleFileInput = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleFileUpload(file);
    }
  };

  const removeEvidence = (indexToRemove) => {
    const newUrls = caseData.evidence_urls.filter((_, index) => index !== indexToRemove);
    updateCaseData('evidence_urls', newUrls);
  };

  return (
    <Card className="bg-white/80 backdrop-blur-sm shadow-lg border border-blue-200">
      <CardHeader>
        <CardTitle className="text-xl text-gray-900">
          Upload Evidence / ஆதாரங்களை பதிவேற்றவும்
        </CardTitle>
        <p className="text-gray-600">Add screenshots, receipts, or chat exports</p>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* Upload Instructions */}
        <div className="bg-green-50 rounded-xl p-6 border border-green-200">
          <h3 className="font-semibold text-green-800 mb-4 flex items-center gap-2">
            <Camera className="w-5 h-5" />
            What to Upload / என்ன பதிவேற்ற வேண்டும்
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <h4 className="font-medium text-green-700 mb-2">Screenshots:</h4>
              <ul className="text-sm text-green-600 space-y-1">
                <li>• Payment confirmations</li>
                <li>• Chat conversations</li>
                <li>• App interfaces</li>
                <li>• Caller ID screenshots</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium text-green-700 mb-2">Documents:</h4>
              <ul className="text-sm text-green-600 space-y-1">
                <li>• Bank statements</li>
                <li>• Email screenshots</li>
                <li>• SMS screenshots</li>
                <li>• Any other proof</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Upload Buttons */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-blue-400 transition-colors">
            <input
              type="file"
              accept="image/*,application/pdf"
              onChange={handleFileInput}
              className="hidden"
              id="file-upload"
            />
            <label htmlFor="file-upload" className="cursor-pointer">
              <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Upload Files</h3>
              <p className="text-sm text-gray-500">Click to select images or PDFs</p>
              <p className="text-xs text-blue-600 mt-2">பைல்களை தேர்ந்தெடுக்கவும்</p>
            </label>
          </div>

          <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:border-blue-400 transition-colors">
            <input
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileInput}
              className="hidden"
              id="camera-upload"
            />
            <label htmlFor="camera-upload" className="cursor-pointer">
              <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <h3 className="font-semibold text-gray-900 mb-2">Take Photo</h3>
              <p className="text-sm text-gray-500">Use camera to capture evidence</p>
              <p className="text-xs text-blue-600 mt-2">கேமரா பயன்படுத்தவும்</p>
            </label>
          </div>
        </div>

        {uploading && (
          <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
            <div className="flex items-center gap-3">
              <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
              <span className="text-blue-800">Uploading evidence... / பதிவேற்றுகிறது...</span>
            </div>
          </div>
        )}

        {/* Uploaded Files */}
        {caseData.evidence_urls.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900">
              Uploaded Evidence ({caseData.evidence_urls.length})
            </h3>
            <div className="space-y-2">
              {caseData.evidence_urls.map((url, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-center gap-3">
                    {url.includes('.pdf') ? (
                      <FileText className="w-6 h-6 text-red-600" />
                    ) : (
                      <Image className="w-6 h-6 text-blue-600" />
                    )}
                    <div>
                      <p className="font-medium text-gray-900">Evidence {index + 1}</p>
                      <a 
                        href={url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-sm text-blue-600 hover:underline"
                      >
                        View file
                      </a>
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeEvidence(index)}
                    className="text-red-600 hover:text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-yellow-50 rounded-xl p-4 border border-yellow-200">
          <p className="text-sm text-yellow-800">
            <strong>Note:</strong> Evidence helps strengthen your case. You can add more evidence later if needed.
          </p>
          <p className="text-sm text-yellow-700 mt-1">
            குறிப்பு: ஆதாரங்கள் உங்கள் வழக்கை வலுப்படுத்த உதவும்.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}