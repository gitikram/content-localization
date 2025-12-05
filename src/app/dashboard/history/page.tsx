'use client';

import { useState } from 'react';
import DashboardLayout from '@/components/DashboardLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Search, Download, Trash2, Eye } from 'lucide-react';

// Mock data
const mockHistory = [
  {
    id: '1',
    title: 'Premium Wireless Headphones',
    contentType: 'product_description',
    languages: ['de', 'fr', 'es', 'ja'],
    createdAt: '2024-01-15',
    status: 'completed',
  },
  {
    id: '2',
    title: 'Summer Sale Campaign',
    contentType: 'ad_copy',
    languages: ['de', 'fr', 'es', 'it', 'pt'],
    createdAt: '2024-01-14',
    status: 'completed',
  },
  {
    id: '3',
    title: 'Welcome Email',
    contentType: 'email',
    languages: ['de', 'fr', 'es'],
    createdAt: '2024-01-13',
    status: 'completed',
  },
  {
    id: '4',
    title: 'Instagram Post',
    contentType: 'social_media',
    languages: ['de', 'fr', 'es', 'ja', 'zh'],
    createdAt: '2024-01-12',
    status: 'completed',
  },
];

export default function HistoryPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredHistory, setFilteredHistory] = useState(mockHistory);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    const filtered = mockHistory.filter(
      (item) =>
        item.title.toLowerCase().includes(query.toLowerCase()) ||
        item.contentType.includes(query.toLowerCase())
    );
    setFilteredHistory(filtered);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Localization History</h1>
          <p className="text-muted-foreground mt-2">
            View and manage all your past localizations
          </p>
        </div>

        {/* Search Bar */}
        <Card>
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by title or content type..."
                value={searchQuery}
                onChange={(e) => handleSearch(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardContent>
        </Card>

        {/* History Table */}
        <Card>
          <CardHeader>
            <CardTitle>All Localizations</CardTitle>
            <CardDescription>
              {filteredHistory.length} localization{filteredHistory.length !== 1 ? 's' : ''}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-4 font-semibold">Title</th>
                    <th className="text-left py-3 px-4 font-semibold">Type</th>
                    <th className="text-left py-3 px-4 font-semibold">Languages</th>
                    <th className="text-left py-3 px-4 font-semibold">Date</th>
                    <th className="text-left py-3 px-4 font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredHistory.length > 0 ? (
                    filteredHistory.map((item) => (
                      <tr key={item.id} className="border-b hover:bg-muted/50 transition-colors">
                        <td className="py-3 px-4 font-medium">{item.title}</td>
                        <td className="py-3 px-4">
                          <Badge variant="outline" className="capitalize">
                            {item.contentType.replace('_', ' ')}
                          </Badge>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-1">
                            {item.languages.map((lang) => (
                              <Badge key={lang} variant="secondary" className="text-xs">
                                {lang.toUpperCase()}
                              </Badge>
                            ))}
                          </div>
                        </td>
                        <td className="py-3 px-4 text-muted-foreground">{item.createdAt}</td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <Button variant="ghost" size="sm" title="View">
                              <Eye className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" title="Download">
                              <Download className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="sm" title="Delete">
                              <Trash2 className="h-4 w-4 text-red-500" />
                            </Button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="py-8 text-center text-muted-foreground">
                        No localizations found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
