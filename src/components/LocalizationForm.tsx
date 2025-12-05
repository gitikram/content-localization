'use client';

import { useState, useMemo } from 'react';
import { useLocalization } from '@/hooks/useLocalization';
import { getAvailableLanguages } from '@/lib/languages';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, AlertCircle, CheckCircle, Search } from 'lucide-react';

const CONTENT_TYPES = [
  { value: 'product_description', label: 'Product Description' },
  { value: 'ad_copy', label: 'Ad Copy' },
  { value: 'email', label: 'Email' },
  { value: 'social_media', label: 'Social Media' },
  { value: 'website_content', label: 'Website Content' },
  { value: 'other', label: 'Other' },
];

export default function LocalizationForm() {
  const [sourceText, setSourceText] = useState('');
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [contentType, setContentType] = useState('product_description');
  const [searchQuery, setSearchQuery] = useState('');
  const { loading, error, results, localize, reset } = useLocalization();

  // Get available languages
  const availableLanguages = useMemo(() => getAvailableLanguages(), []);

  // Filter languages based on search query
  const filteredLanguages = useMemo(() => {
    if (!searchQuery.trim()) return availableLanguages;
    const query = searchQuery.toLowerCase();
    return availableLanguages.filter(
      (lang) =>
        lang.code.toLowerCase().includes(query) ||
        lang.name.toLowerCase().includes(query)
    );
  }, [searchQuery, availableLanguages]);

  const handleLanguageToggle = (code: string) => {
    setSelectedLanguages((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const handleSelectAll = () => {
    if (selectedLanguages.length === filteredLanguages.length) {
      setSelectedLanguages([]);
    } else {
      setSelectedLanguages(filteredLanguages.map((lang) => lang.code));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!sourceText.trim()) {
      alert('Please enter text to localize');
      return;
    }

    if (selectedLanguages.length === 0) {
      alert('Please select at least one target language');
      return;
    }

    await localize({
      sourceText,
      targetLanguages: selectedLanguages,
      contentType: contentType as any,
    });
  };

  const handleReset = () => {
    setSourceText('');
    setSelectedLanguages([]);
    setContentType('product_description');
    setSearchQuery('');
    reset();
  };

  return (
    <div className="space-y-6">
      {/* Input Form */}
      <Card>
        <CardHeader>
          <CardTitle>Localize Your Content</CardTitle>
          <CardDescription>
            Enter your content and select target languages for localization. Supports 90+ languages and cultures worldwide.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            {/* Content Type Selection */}
            <div className="space-y-3">
              <label className="text-sm font-medium">Content Type</label>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                {CONTENT_TYPES.map((type) => (
                  <button
                    key={type.value}
                    type="button"
                    onClick={() => setContentType(type.value)}
                    className={`px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                      contentType === type.value
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-muted-foreground hover:bg-muted/80'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Source Text Input */}
            <div className="space-y-2">
              <label htmlFor="sourceText" className="text-sm font-medium">
                Content to Localize
              </label>
              <textarea
                id="sourceText"
                placeholder="Enter your product description, ad copy, or any content you want to localize..."
                value={sourceText}
                onChange={(e) => setSourceText(e.target.value)}
                disabled={loading}
                className="w-full h-32 px-3 py-2 border border-input rounded-md bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary disabled:opacity-50"
              />
              <p className="text-xs text-muted-foreground">
                {sourceText.length} characters
              </p>
            </div>

            {/* Language Selection */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium">
                  Target Languages ({selectedLanguages.length} selected)
                </label>
                <button
                  type="button"
                  onClick={handleSelectAll}
                  className="text-xs text-primary hover:underline"
                >
                  {selectedLanguages.length === filteredLanguages.length
                    ? 'Deselect All'
                    : 'Select All'}
                </button>
              </div>

              {/* Search Bar */}
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
                <Input
                  type="text"
                  placeholder="Search languages (e.g., 'German', 'de', 'French')..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  disabled={loading}
                  className="pl-10"
                />
              </div>

              {/* Language Grid */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 max-h-96 overflow-y-auto p-2 border border-input rounded-md">
                {filteredLanguages.length > 0 ? (
                  filteredLanguages.map((lang) => (
                    <button
                      key={lang.code}
                      type="button"
                      onClick={() => handleLanguageToggle(lang.code)}
                      disabled={loading}
                      title={lang.name}
                      className={`px-2 py-2 rounded-md text-xs font-medium transition-colors truncate ${
                        selectedLanguages.includes(lang.code)
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground hover:bg-muted/80'
                      } disabled:opacity-50`}
                    >
                      {lang.code.toUpperCase()}
                    </button>
                  ))
                ) : (
                  <p className="col-span-full text-center text-sm text-muted-foreground py-4">
                    No languages found
                  </p>
                )}
              </div>

              {/* Selected Languages Display */}
              {selectedLanguages.length > 0 && (
                <div className="p-3 bg-muted rounded-md">
                  <p className="text-xs font-medium mb-2">Selected:</p>
                  <div className="flex flex-wrap gap-1">
                    {selectedLanguages.map((code) => {
                      const lang = availableLanguages.find((l) => l.code === code);
                      return (
                        <span
                          key={code}
                          className="inline-flex items-center gap-1 px-2 py-1 bg-primary text-primary-foreground text-xs rounded"
                        >
                          {lang?.name || code}
                          <button
                            type="button"
                            onClick={() => handleLanguageToggle(code)}
                            className="ml-1 hover:opacity-70"
                          >
                            ×
                          </button>
                        </span>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                type="submit"
                disabled={loading || !sourceText.trim() || selectedLanguages.length === 0}
                className="flex-1"
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Localizing...
                  </>
                ) : (
                  'Localize Content'
                )}
              </Button>
              {results && (
                <Button type="button" variant="outline" onClick={handleReset}>
                  Clear Results
                </Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Results Display */}
      {results && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle className="h-5 w-5 text-green-600" />
              Localization Results
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {Object.entries(results.results).map(([langCode, langResult]) => (
              <div key={langCode} className="border-b pb-6 last:border-b-0">
                <h3 className="text-lg font-semibold mb-4">
                  {langResult.culture} ({langCode.toUpperCase()})
                </h3>

                {/* Variations */}
                <div className="space-y-4">
                  {langResult.variations.map((variation, idx) => (
                    <div key={idx} className="bg-muted p-4 rounded-lg space-y-2">
                      <h4 className="font-medium text-primary">
                        {variation.title}
                      </h4>
                      <p className="text-sm">{variation.localizedText}</p>
                      <div className="text-xs text-muted-foreground space-y-1">
                        <p>
                          <strong>Reasoning:</strong> {variation.reasoning}
                        </p>
                        {variation.culturalNotes && (
                          <p>
                            <strong>Cultural Notes:</strong>{' '}
                            {variation.culturalNotes}
                          </p>
                        )}
                        {variation.keywords.length > 0 && (
                          <p>
                            <strong>Keywords:</strong>{' '}
                            {variation.keywords.join(', ')}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* SEO Tips */}
                {langResult.seoTips && (
                  <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                    <p className="text-sm">
                      <strong>SEO Tips:</strong> {langResult.seoTips}
                    </p>
                  </div>
                )}

                {/* Warnings */}
                {langResult.warnings.length > 0 && (
                  <div className="mt-4 p-3 bg-yellow-50 rounded-lg">
                    <p className="text-sm font-medium mb-1">Warnings:</p>
                    <ul className="text-sm space-y-1">
                      {langResult.warnings.map((warning, idx) => (
                        <li key={idx}>• {warning}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  );
}
