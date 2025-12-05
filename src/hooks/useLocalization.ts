'use client';

import { useState, useCallback } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import type { LocalizationResponse } from '@/lib/openai';

interface UseLocalizationOptions {
  sourceText: string;
  targetLanguages: string[];
  contentType?: 'product_description' | 'ad_copy' | 'email' | 'social_media' | 'website_content' | 'other';
  projectId?: string;
}

interface UseLocalizationState {
  loading: boolean;
  error: string | null;
  results: LocalizationResponse | null;
  jobId: string | null;
}

export function useLocalization() {
  const { session } = useAuth();
  const [state, setState] = useState<UseLocalizationState>({
    loading: false,
    error: null,
    results: null,
    jobId: null,
  });

  const localize = useCallback(
    async (options: UseLocalizationOptions) => {
      if (!session?.access_token) {
        setState((prev) => ({
          ...prev,
          error: 'You must be logged in to use this feature',
        }));
        return null;
      }

      setState((prev) => ({
        ...prev,
        loading: true,
        error: null,
      }));

      try {
        const response = await fetch('/api/localize', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${session.access_token}`,
          },
          body: JSON.stringify({
            sourceText: options.sourceText,
            sourceLang: 'en',
            targetLanguages: options.targetLanguages,
            contentType: options.contentType || 'other',
            projectId: options.projectId,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.error || 'Failed to localize content');
        }

        const data = await response.json();

        setState((prev) => ({
          ...prev,
          results: data.results,
          jobId: data.jobId,
          loading: false,
        }));

        return data;
      } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'An error occurred';
        setState((prev) => ({
          ...prev,
          error: errorMessage,
          loading: false,
        }));
        return null;
      }
    },
    [session?.access_token]
  );

  const reset = useCallback(() => {
    setState({
      loading: false,
      error: null,
      results: null,
      jobId: null,
    });
  }, []);

  return {
    ...state,
    localize,
    reset,
  };
}
