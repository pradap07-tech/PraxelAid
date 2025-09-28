
import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Plus, Eye, FileText, Users, Phone, AlertTriangle } from "lucide-react";
import Text from "../components/Text";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-green-600 rounded-2xl flex items-center justify-center shadow-lg">
              <Shield className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            PraxelAid
          </h1>
          <Text 
            en="Your Protection Against Scams"
            ta="மோசடிக்கு எதிராக உங்கள் பாதுகாப்பு"
            className="text-xl text-blue-700 font-semibold mb-4 block"
          />
          <Text 
            en="Quick help for scam victims. File complaints, store evidence, and connect with support services."
            ta="மோசடி பாதிக்கப்பட்டவர்களுக்கு விரைவான உதவி. புகார்களை பதிவு செய்து, ஆதாரங்களை சேகரித்து, ஆதரவு சேவைகளுடன் இணைந்து கொள்ளுங்கள்."
            className="text-lg text-gray-600 max-w-2xl mx-auto mb-8 block"
          />
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={createPageUrl("ReportCase")}>
              <Button size="lg" className="bg-gradient-to-r from-red-600 to-red-700 hover:from-red-700 hover:to-red-800 text-white shadow-lg text-lg px-8 py-6 w-full sm:w-auto">
                <AlertTriangle className="w-6 h-6 mr-3" />
                <Text 
                  en="I was Scammed"
                  ta="நான் மோசடி செய்யப்பட்டேன்"
                />
              </Button>
            </Link>
            <Link to={createPageUrl("Watchlist")}>
              <Button variant="outline" size="lg" className="border-2 border-blue-600 text-blue-700 hover:bg-blue-50 text-lg px-8 py-6 w-full sm:w-auto">
                <Eye className="w-6 h-6 mr-3" />
                <Text 
                  en="Check Watchlist"
                  ta="பட்டியலை சரிபார்க்கவும்"
                />
              </Button>
            </Link>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <Link to={createPageUrl("ReportCase")}>
            <Card className="hover:shadow-lg transition-all duration-300 border-2 border-transparent hover:border-blue-200 bg-white/80 backdrop-blur-sm">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-red-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Plus className="w-8 h-8 text-red-600" />
                </div>
                <CardTitle className="text-xl text-gray-900">
                  <Text en="Report New Case" ta="புதிய புகார் பதிவு" />
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <Text 
                  en="File a new scam report with guided help"
                  ta="வழிகாட்டுதலுடன் புதிய மோசடி புகார் பதிவு செய்யுங்கள்"
                  className="text-gray-600"
                />
              </CardContent>
            </Card>
          </Link>

          <Link to={createPageUrl("MyCases")}>
            <Card className="hover:shadow-lg transition-all duration-300 border-2 border-transparent hover:border-blue-200 bg-white/80 backdrop-blur-sm">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-blue-600" />
                </div>
                <CardTitle className="text-xl text-gray-900">
                  <Text en="My Cases" ta="என் வழக்குகள்" />
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <Text 
                  en="View and manage your submitted cases"
                  ta="சமர்பித்த வழக்குகளை பார்வையிட்டு நிர்வகிக்கவும்"
                  className="text-gray-600"
                />
              </CardContent>
            </Card>
          </Link>

          <Link to={createPageUrl("Watchlist")}>
            <Card className="hover:shadow-lg transition-all duration-300 border-2 border-transparent hover:border-blue-200 bg-white/80 backdrop-blur-sm">
              <CardHeader className="text-center pb-4">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Eye className="w-8 h-8 text-green-600" />
                </div>
                <CardTitle className="text-xl text-gray-900">
                  <Text en="Scammer Watchlist" ta="கண்காணிப்பு பட்டியல்" />
                </CardTitle>
              </CardHeader>
              <CardContent className="text-center">
                <Text 
                  en="Check reported scammer details"
                  ta="புகாரளிக்கப்பட்ட மோசடி விவரங்களைச் சரிபார்க்கவும்"
                  className="text-gray-600"
                />
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Help Section */}
        <Card className="bg-gradient-to-r from-blue-600 to-green-600 text-white shadow-xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl flex items-center justify-center gap-3">
              <Users className="w-8 h-8" />
              <Text 
                en="Need Immediate Help?"
                ta="உடனடி உதவி தேவையா?"
              />
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <Text 
              en="If you are in immediate danger or have lost a large amount, contact authorities right away."
              ta="உடனடி ஆபத்து இருந்தால் அல்லது அதிக தொகை இழந்திருந்தால், உடனடியாக அதிகாரிகளைத் தொடர்பு கொள்ளுங்கள்."
              className="text-lg opacity-90 block"
            />
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <div className="bg-white/20 rounded-xl p-4">
                <Phone className="w-6 h-6 mx-auto mb-2" />
                <p className="font-bold text-lg">1930</p>
                <Text 
                  en="Cyber Crime Helpline"
                  ta="சைபர் க்ரைம் உதவி"
                  className="text-sm opacity-80"
                />
              </div>
              <div className="bg-white/20 rounded-xl p-4">
                <Phone className="w-6 h-6 mx-auto mb-2" />
                <p className="font-bold text-lg">100</p>
                <Text 
                  en="Police Emergency"
                  ta="காவல்துறை அவசர"
                  className="text-sm opacity-80"
                />
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personal Contact Section */}
        <Card className="mt-8 bg-white/80 backdrop-blur-sm shadow-lg border border-green-200">
          <CardHeader className="text-center">
            <CardTitle className="text-xl text-gray-900 flex items-center justify-center gap-3">
              <Users className="w-6 h-6 text-green-600" />
              <Text 
                en="App Support & Questions"
                ta="ஆப் ஆதரவு & கேள்விகள்"
              />
            </CardTitle>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <Text 
              en="Having trouble with the app or need guidance? Contact our developer directly:"
              ta="ஆப்பில் சிக்கல் இருக்கிறதா அல்லது வழிகாட்டுதல் தேவையா? எங்கள் டெவலப்பரை நேரடியாக தொடர்பு கொள்ளுங்கள்:"
              className="text-gray-600 mb-6 block"
            />
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
                <Phone className="w-8 h-8 mx-auto mb-3 text-blue-600" />
                <p className="font-bold text-lg text-blue-800">Call/WhatsApp</p>
                <a href="tel:+919094484492" className="text-blue-600 hover:underline font-mono">
                  +91 9094484492
                </a>
              </div>
              <div className="bg-green-50 rounded-xl p-4 border border-green-200">
                <div className="w-8 h-8 mx-auto mb-3 bg-green-600 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">@</span>
                </div>
                <p className="font-bold text-lg text-green-800">Email</p>
                <a href="mailto:pradaptamil07@gmail.com" className="text-green-600 hover:underline text-sm">
                  pradaptamil07@gmail.com
                </a>
              </div>
              <div className="bg-pink-50 rounded-xl p-4 border border-pink-200">
                <div className="w-8 h-8 mx-auto mb-3 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-bold">#</span>
                </div>
                <p className="font-bold text-lg text-pink-800">Instagram</p>
                <span className="text-pink-600 font-mono text-sm">_jxprdz._y</span>
              </div>
            </div>
            <div className="mt-6 bg-yellow-50 rounded-xl p-4 border border-yellow-200">
              <Text 
                en="📱 Best to contact via WhatsApp for quick response in Tamil or English"
                ta="📱 தமிழ் அல்லது ஆங்கிலத்தில் விரைவான பதிலுக்கு WhatsApp மூலம் தொடர்பு கொள்வது சிறந்தது"
                className="text-yellow-800 text-sm"
              />
            </div>
          </CardContent>
        </Card>

        {/* Safety Tips */}
        <div className="mt-12 bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-blue-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            <Text en="Safety Tips" ta="பாதுகாப்பு குறிப்புகள்" />
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-red-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  <Text en="Never share OTP" ta="OTP பகிர வேண்டாம்" />
                </h4>
                <Text 
                  en="Never give your OTP to anyone over phone or message"
                  ta="தொலைபேசி அல்லது செய்தி மூலம் யாருக்கும் உங்கள் OTP வழங்காதீர்கள்"
                  className="text-gray-600 text-sm"
                />
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900 mb-2">
                  <Text en="Verify before paying" ta="பணம் செலுத்த முன் சரிபார்க்கவும்" />
                </h4>
                <Text 
                  en="Always verify the recipient details before making any payment"
                  ta="எந்த பேமெண்ட் செய்யும் முன்பும் பெறுநரின் விவரங்களை சரிபார்க்கவும்"
                  className="text-gray-600 text-sm"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
