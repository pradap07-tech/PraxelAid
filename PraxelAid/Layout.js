
import React, { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { Shield, Home, Plus, List, Eye, Settings, Phone } from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { LanguageProvider, useLanguage } from "./components/LanguageSwitcher";
import LanguageSwitcher from "./components/LanguageSwitcher";
import Text from "./components/Text";

function LayoutContent({ children, currentPageName }) {
  const location = useLocation();
  const { language } = useLanguage();

  const navigationItems = [
    {
      title: { en: "Home", ta: "முகப்பு" },
      url: createPageUrl("Home"),
      icon: Home,
    },
    {
      title: { en: "Report Scam", ta: "புகார்" },
      url: createPageUrl("ReportCase"),
      icon: Plus,
    },
    {
      title: { en: "My Cases", ta: "என் வழக்குகள்" },
      url: createPageUrl("MyCases"),
      icon: List,
    },
    {
      title: { en: "Watchlist", ta: "கண்காணிப்பு" },
      url: createPageUrl("Watchlist"),
      icon: Eye,
    },
    {
      title: { en: "Admin", ta: "நிர்வாகம்" },
      url: createPageUrl("Admin"),
      icon: Settings,
    },
  ];

  useEffect(() => {
    if (currentPageName && currentPageName !== 'Home') {
      document.title = `${currentPageName} | PraxelAid`;
    } else {
      document.title = 'PraxelAid - Scam Victim Support';
    }
  }, [currentPageName]);

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gradient-to-br from-blue-50 via-white to-green-50">
        <Sidebar className="border-r border-blue-200 bg-white/80 backdrop-blur-sm">
          <SidebarHeader className="border-b border-blue-200 p-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="font-bold text-xl text-gray-900">PraxelAid</h2>
                <Text 
                  en="Against Scams"
                  ta="மோசடிக்கு எதிராக"
                  className="text-sm text-blue-600 font-medium"
                />
              </div>
            </div>
          </SidebarHeader>
          
          <SidebarContent className="p-4">
            <SidebarGroup>
              <SidebarGroupContent>
                <SidebarMenu className="space-y-2">
                  {navigationItems.map((item, index) => (
                    <SidebarMenuItem key={index}>
                      <SidebarMenuButton 
                        asChild 
                        className={`hover:bg-blue-50 hover:text-blue-700 transition-all duration-200 rounded-xl p-4 text-base ${
                          location.pathname === item.url ? 'bg-blue-100 text-blue-800 shadow-sm' : 'text-gray-700'
                        }`}
                      >
                        <Link to={item.url} className="flex items-center gap-4">
                          <item.icon className="w-5 h-5" />
                          <Text 
                            en={item.title.en}
                            ta={item.title.ta}
                            className="font-medium"
                          />
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>

            <SidebarGroup className="mt-8">
              <SidebarGroupLabel className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-4 py-2">
                <Text en="Emergency" ta="அவசரம்" />
              </SidebarGroupLabel>
              <SidebarGroupContent>
                <div className="px-4 py-3 bg-red-50 rounded-xl border border-red-200">
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="w-4 h-4 text-red-600" />
                    <div>
                      <Text 
                        en="Cyber Crime Helpline"
                        ta="சைபர் க்ரைம் உதவி"
                        className="font-semibold text-red-800 block"
                      />
                      <p className="text-red-700">1930</p>
                    </div>
                  </div>
                </div>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>

          <SidebarFooter className="border-t border-blue-200 p-4 bg-gradient-to-r from-blue-50 to-green-50">
            <div className="space-y-4">
              <div className="text-center">
                <Text 
                  en="Safe & Secure"
                  ta="பாதுகாப்பான தளம்"
                  className="text-sm font-medium text-gray-700"
                />
              </div>
              
              {/* Developer Contact */}
              <div className="bg-white/80 rounded-xl p-4 border border-blue-200">
                <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                  <Text en="Need Help?" ta="உதவி தேவையா?" />
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3 h-3 text-blue-600" />
                    <a href="tel:+919094484492" className="text-blue-600 hover:underline">
                      +91 9094484492
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 text-green-600">@</span>
                    <a href="mailto:pradaptamil07@gmail.com" className="text-green-600 hover:underline text-xs">
                      pradaptamil07@gmail.com
                    </a>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 text-pink-600">#</span>
                    <span className="text-pink-600 text-xs">_jxprdz._y</span>
                  </div>
                </div>
              </div>
            </div>
          </SidebarFooter>
        </Sidebar>

        <main className="flex-1 flex flex-col">
          <header className="bg-white/80 backdrop-blur-sm border-b border-blue-200 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <SidebarTrigger className="hover:bg-blue-100 p-2 rounded-lg transition-colors duration-200 md:hidden" />
                <div className="flex items-center gap-2 md:hidden">
                  <Shield className="w-6 h-6 text-blue-600" />
                  <h1 className="text-xl font-bold text-gray-900">PraxelAid</h1>
                </div>
              </div>
              <LanguageSwitcher />
            </div>
          </header>

          <div className="flex-1 overflow-auto">
            {children}
          </div>
        </main>
      </div>
    </SidebarProvider>
  );
}

export default function Layout({ children, currentPageName }) {
  return (
    <LanguageProvider>
      <LayoutContent children={children} currentPageName={currentPageName} />
    </LanguageProvider>
  );
}
