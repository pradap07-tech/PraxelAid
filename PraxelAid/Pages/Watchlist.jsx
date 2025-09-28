import React, { useState, useEffect } from "react";
import { WatchlistEntry } from "@/entities/WatchlistEntry";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Search, AlertTriangle, Phone, CreditCard, User, Shield, Eye } from "lucide-react";

const scamTypeMap = {
  "UPI_fraud": "UPI Fraud",
  "loan_app": "Loan App",
  "job_scam": "Job Scam", 
  "romance_scam": "Romance",
  "investment_fraud": "Investment",
  "other": "Other"
};

const scamTypeColors = {
  "UPI_fraud": "bg-red-100 text-red-800",
  "loan_app": "bg-orange-100 text-orange-800",
  "job_scam": "bg-blue-100 text-blue-800",
  "romance_scam": "bg-pink-100 text-pink-800",
  "investment_fraud": "bg-purple-100 text-purple-800",
  "other": "bg-gray-100 text-gray-800"
};

export default function Watchlist() {
  const [watchlistEntries, setWatchlistEntries] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("all");

  useEffect(() => {
    loadWatchlist();
  }, []);

  const loadWatchlist = async () => {
    try {
      const entries = await WatchlistEntry.list('-created_date');
      // Only show verified entries to public
      const verifiedEntries = entries.filter(entry => entry.verified === true || entry.report_count >= 3);
      setWatchlistEntries(verifiedEntries);
    } catch (error) {
      console.error("Error loading watchlist:", error);
    }
    setIsLoading(false);
  };

  const filteredEntries = watchlistEntries.filter(entry => {
    const matchesSearch = searchTerm === "" || 
      (entry.suspect_phone && entry.suspect_phone.includes(searchTerm)) ||
      (entry.suspect_upi && entry.suspect_upi.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (entry.suspect_name && entry.suspect_name.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesFilter = filterType === "all" || entry.scam_type === filterType;
    
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Eye className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Scammer Watchlist</h1>
          <p className="text-xl text-red-600 font-semibold">மோசடி கண்காணிப்பு பட்டியல்</p>
          <p className="text-gray-600 mt-2">Check if a number or UPI ID has been reported by other victims</p>
        </div>

        {/* Warning */}
        <Card className="bg-red-50 border-red-200 shadow-lg mb-8">
          <CardContent className="p-6">
            <div className="flex items-start gap-4">
              <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold text-red-800 mb-2">Important Warning / முக்கிய எச்சரிக்கை</h3>
                <p className="text-red-700 text-sm">
                  This list contains information reported by victims. Numbers may be spoofed or innocent people may be falsely listed. 
                  Always verify before taking action.
                </p>
                <p className="text-red-600 text-sm mt-2">
                  இந்த பட்டியலில் பாதிக்கப்பட்டவர்களால் அறிவிக்கப்பட்ட தகவல்கள் உள்ளன. எண்கள் போலியாக இருக்கலாம் அல்லது நிரபராதிகள் தவறாக பட்டியலிடப்பட்டிருக்கலாம்.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Search and Filter */}
        <Card className="bg-white/80 backdrop-blur-sm shadow-lg border border-blue-200 mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <Search className="w-6 h-6 text-blue-600" />
              Search Watchlist / தேடல்
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                placeholder="Search by phone number, UPI ID, or name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 text-lg p-4 border-2 border-gray-200 focus:border-blue-500"
              />
            </div>
            
            <div className="flex flex-wrap gap-2">
              <Button
                variant={filterType === "all" ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterType("all")}
              >
                All Types
              </Button>
              {Object.entries(scamTypeMap).map(([key, label]) => (
                <Button
                  key={key}
                  variant={filterType === key ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilterType(key)}
                  className={filterType === key ? scamTypeColors[key] : ''}
                >
                  {label}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Results */}
        {isLoading ? (
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          </div>
        ) : filteredEntries.length === 0 ? (
          <Card className="bg-white/80 backdrop-blur-sm shadow-lg border border-blue-200">
            <CardContent className="text-center py-16">
              <Shield className="w-16 h-16 text-green-500 mx-auto mb-6" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {searchTerm ? "No Matches Found" : "No Entries Yet"}
              </h3>
              <p className="text-gray-600">
                {searchTerm 
                  ? "The number or details you searched for are not in our watchlist."
                  : "No verified scammer reports have been submitted yet."
                }
              </p>
              <p className="text-green-600 font-medium mt-2">
                {searchTerm 
                  ? "தேடிய எண் அல்லது விபரங்கள் எங்கள் பட்டியலில் இல்லை."
                  : "இன்னும் சரிபார்க்கப்பட்ட மோசடி அறிக்கைகள் எதுவும் இல்லை."
                }
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredEntries.map((entry) => (
              <Card key={entry.id} className="bg-white/80 backdrop-blur-sm shadow-lg border border-red-200 hover:shadow-xl transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <Badge className={`${scamTypeColors[entry.scam_type]} border`}>
                        {scamTypeMap[entry.scam_type]}
                      </Badge>
                      <Badge variant="outline" className="border-orange-300 text-orange-700">
                        {entry.report_count} reports
                      </Badge>
                      {entry.verified && (
                        <Badge className="bg-green-100 text-green-800 border-green-200">
                          Verified
                        </Badge>
                      )}
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {entry.suspect_phone && (
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <Phone className="w-5 h-5 text-red-600" />
                        <div>
                          <p className="text-sm text-gray-500">Phone Number</p>
                          <p className="font-mono font-medium text-gray-900">{entry.suspect_phone}</p>
                        </div>
                      </div>
                    )}

                    {entry.suspect_upi && (
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <CreditCard className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="text-sm text-gray-500">UPI ID</p>
                          <p className="font-mono font-medium text-gray-900">{entry.suspect_upi}</p>
                        </div>
                      </div>
                    )}

                    {entry.suspect_name && (
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <User className="w-5 h-5 text-purple-600" />
                        <div>
                          <p className="text-sm text-gray-500">Name Used</p>
                          <p className="font-medium text-gray-900">{entry.suspect_name}</p>
                        </div>
                      </div>
                    )}
                  </div>

                  {entry.description && (
                    <div className="mt-4 p-3 bg-red-50 rounded-lg border border-red-200">
                      <p className="text-sm text-red-800">
                        <strong>Scam Method:</strong> {entry.description}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Bottom CTA */}
        <Card className="bg-gradient-to-r from-blue-600 to-green-600 text-white shadow-xl mt-12">
          <CardContent className="text-center p-8">
            <h3 className="text-xl font-bold mb-4">Been Scammed? Help Others!</h3>
            <p className="mb-6 opacity-90">
              Report your case to help protect others from the same scammers.
            </p>
            <p className="text-blue-100 font-medium mb-6">
              மோசடி செய்யப்பட்டீர்களா? மற்றவர்களுக்கு உதவுங்கள்!
            </p>
            <Button size="lg" variant="secondary">
              <AlertTriangle className="w-5 h-5 mr-3" />
              Report a Scammer
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}