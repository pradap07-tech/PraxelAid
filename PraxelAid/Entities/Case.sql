
import React, { useState, useEffect, useCallback } from "react";
import { Case } from "@/entities/Case";
import { WatchlistEntry } from "@/entities/WatchlistEntry";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { Users, FileText, Eye, AlertTriangle, TrendingUp, CheckCircle, XCircle } from "lucide-react";

export default function Admin() {
  const [cases, setCases] = useState([]);
  const [watchlistEntries, setWatchlistEntries] = useState([]);
  const [stats, setStats] = useState({});
  const [isLoading, setIsLoading] = useState(true);

  // Memoize calculateStats since it's used by loadData and its dependencies are stable.
  const calculateStats = useCallback((casesData, watchlistData) => {
    const totalAmount = casesData.reduce((sum, c) => sum + (c.amount_lost || 0), 0);
    const scamTypeCounts = casesData.reduce((acc, c) => {
      acc[c.scam_type] = (acc[c.scam_type] || 0) + 1;
      return acc;
    }, {});

    const statusCounts = casesData.reduce((acc, c) => {
      acc[c.status] = (acc[c.status] || 0) + 1;
      return acc;
    }, {});

    setStats({
      totalCases: casesData.length,
      totalAmount,
      pendingWatchlist: watchlistData.filter(w => !w.verified).length,
      verifiedWatchlist: watchlistData.filter(w => w.verified).length,
      scamTypeCounts,
      statusCounts
    });
  }, [setStats]); // setStats is a stable setter from React's useState.

  // Memoize loadData to make it stable for useEffect and for reuse in other functions.
  const loadData = useCallback(async () => {
    try {
      const [casesData, watchlistData] = await Promise.all([
        Case.list('-created_date'),
        WatchlistEntry.list('-created_date')
      ]);
      
      setCases(casesData);
      setWatchlistEntries(watchlistData);
      calculateStats(casesData, watchlistData); // calculateStats is a dependency here
    } catch (error) {
      console.error("Error loading admin data:", error);
    }
    setIsLoading(false); // setIsLoading is a dependency here
  }, [setCases, setWatchlistEntries, calculateStats, setIsLoading]); // All these are stable setters or memoized functions.

  useEffect(() => {
    loadData();
  }, [loadData]); // loadData is now stable and included as a dependency.

  const approveWatchlistEntry = async (entryId) => {
    try {
      await WatchlistEntry.update(entryId, { verified: true, status: 'verified' });
      loadData(); // Re-fetch all data to update the UI after approval
    } catch (error) {
      console.error("Error approving entry:", error);
    }
  };

  const rejectWatchlistEntry = async (entryId) => {
    try {
      await WatchlistEntry.update(entryId, { status: 'flagged' });
      loadData(); // Re-fetch all data to update the UI after rejection
    } catch (error) {
      console.error("Error rejecting entry:", error);
    }
  };

  const scamTypeColors = {
    "UPI_fraud": "#ef4444",
    "loan_app": "#f97316", 
    "job_scam": "#3b82f6",
    "romance_scam": "#ec4899",
    "investment_fraud": "#8b5cf6",
    "other": "#6b7280"
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 p-4 md:p-8">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Dashboard</h1>
          <p className="text-xl text-blue-600 font-medium">நிர்வாக டாஷ்போர்டு</p>
          <p className="text-gray-600">Monitor cases and moderate watchlist entries</p>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-white/80 backdrop-blur-sm shadow-lg border border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Cases</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.totalCases || 0}</p>
                </div>
                <FileText className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm shadow-lg border border-green-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Total Amount Lost</p>
                  <p className="text-2xl font-bold text-gray-900">₹{(stats.totalAmount || 0).toLocaleString('en-IN')}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm shadow-lg border border-yellow-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Pending Approvals</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.pendingWatchlist || 0}</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-yellow-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm shadow-lg border border-purple-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-500">Verified Entries</p>
                  <p className="text-2xl font-bold text-gray-900">{stats.verifiedWatchlist || 0}</p>
                </div>
                <Eye className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="cases" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 bg-white/80 backdrop-blur-sm">
            <TabsTrigger value="cases">Recent Cases</TabsTrigger>
            <TabsTrigger value="watchlist">Moderate Watchlist</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="cases">
            <Card className="bg-white/80 backdrop-blur-sm shadow-lg border border-blue-200">
              <CardHeader>
                <CardTitle>Recent Cases / சமீபத்திய வழக்குகள்</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {cases.slice(0, 10).map((caseItem) => (
                    <div key={caseItem.id} className="flex items-center justify-between p-4 border rounded-xl hover:bg-gray-50">
                      <div className="flex items-center gap-4">
                        <div>
                          <p className="font-semibold text-gray-900">Case #{caseItem.case_number}</p>
                          <p className="text-sm text-gray-500">{caseItem.victim_phone || 'Anonymous'}</p>
                        </div>
                        <Badge variant="secondary" className="bg-red-100 text-red-800">
                          {caseItem.scam_type.replace('_', ' ')}
                        </Badge>
                        <Badge className={
                          caseItem.status === 'submitted' ? 'bg-blue-100 text-blue-800' :
                          caseItem.status === 'police_filed' ? 'bg-purple-100 text-purple-800' :
                          caseItem.status === 'resolved' ? 'bg-green-100 text-green-800' :
                          'bg-gray-100 text-gray-800'
                        }>
                          {caseItem.status.replace('_', ' ')}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <p className="font-medium text-gray-900">₹{(caseItem.amount_lost || 0).toLocaleString('en-IN')}</p>
                        <p className="text-sm text-gray-500">{caseItem.evidence_urls?.length || 0} evidence</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="watchlist">
            <Card className="bg-white/80 backdrop-blur-sm shadow-lg border border-yellow-200">
              <CardHeader>
                <CardTitle>Pending Watchlist Approvals / அனுமதி காத்திருக்கும் பட்டியல்</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {watchlistEntries.filter(entry => !entry.verified && entry.status !== 'flagged').map((entry) => (
                    <div key={entry.id} className="p-4 border rounded-xl bg-yellow-50">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <Badge className="bg-red-100 text-red-800 mb-2">
                            {entry.scam_type.replace('_', ' ')}
                          </Badge>
                          <p className="font-medium text-gray-900 mb-2">{entry.description}</p>
                          <div className="space-y-1 text-sm">
                            {entry.suspect_phone && <p><strong>Phone:</strong> {entry.suspect_phone}</p>}
                            {entry.suspect_upi && <p><strong>UPI:</strong> {entry.suspect_upi}</p>}
                            {entry.suspect_name && <p><strong>Name:</strong> {entry.suspect_name}</p>}
                          </div>
                          <Badge variant="outline" className="mt-2">
                            {entry.report_count} reports
                          </Badge>
                        </div>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => approveWatchlistEntry(entry.id)}
                            className="bg-green-600 hover:bg-green-700"
                          >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Approve
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => rejectWatchlistEntry(entry.id)}
                          >
                            <XCircle className="w-4 h-4 mr-2" />
                            Reject
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                  
                  {watchlistEntries.filter(entry => !entry.verified && entry.status !== 'flagged').length === 0 && (
                    <div className="text-center py-8">
                      <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-4" />
                      <p className="text-gray-600">No pending approvals</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="analytics">
            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="bg-white/80 backdrop-blur-sm shadow-lg border border-blue-200">
                <CardHeader>
                  <CardTitle>Cases by Scam Type</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={Object.entries(stats.scamTypeCounts || {}).map(([type, count]) => ({
                      name: type.replace('_', ' '),
                      count
                    }))}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" angle={-45} textAnchor="end" height={80} />
                      <YAxis />
                      <Tooltip />
                      <Bar dataKey="count" fill="#3b82f6" />
                    </BarChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="bg-white/80 backdrop-blur-sm shadow-lg border border-green-200">
                <CardHeader>
                  <CardTitle>Case Status Distribution</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={Object.entries(stats.statusCounts || {}).map(([status, count]) => ({
                          name: status.replace('_', ' '),
                          value: count
                        }))}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        label={({name, percent}) => `${name} ${(percent * 100).toFixed(0)}%`}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                      >
                        {Object.entries(stats.statusCounts || {}).map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={['#3b82f6', '#10b981', '#f59e0b', '#ef4444'][index % 4]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
