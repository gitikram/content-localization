import { NextRequest, NextResponse } from 'next/server';
import { localizeContentMultiple, LocalizationRequest } from '@/lib/openai';
import { supabase } from '@/lib/supabase';
import { createUserClient } from '@/lib/supabaseServer';

/**
 * POST /api/localize
 * Handles localization requests from authenticated users
 */
export async function POST(request: NextRequest) {
  try {
    // Get the authorization header
    const authHeader = request.headers.get('authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json(
        { error: 'Unauthorized: Missing or invalid authorization header' },
        { status: 401 }
      );
    }

    const token = authHeader.substring(7);

    // Verify the token with Supabase
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser(token);

    if (authError || !user) {
      return NextResponse.json(
        { error: 'Unauthorized: Invalid token' },
        { status: 401 }
      );
    }

    // Parse the request body
    const body = await request.json();
    const {
      sourceText,
      sourceLang = 'en',
      targetLanguages,
      contentType,
      projectId,
    } = body;

    // Validate required fields
    if (!sourceText || !targetLanguages || !Array.isArray(targetLanguages)) {
      return NextResponse.json(
        {
          error: 'Invalid request: sourceText and targetLanguages are required',
        },
        { status: 400 }
      );
    }

    if (targetLanguages.length === 0) {
      return NextResponse.json(
        { error: 'Invalid request: targetLanguages cannot be empty' },
        { status: 400 }
      );
    }

    // Create the localization request
    const localizationRequest: LocalizationRequest = {
      sourceText,
      sourceLang,
      targetLanguages,
      contentType: contentType || 'other',
    };

    // Create user-bound client for RLS-aware queries
    const db = createUserClient(token);

    // Create a job record in the database
    const { data: jobData, error: jobError } = await db
      .from('localization_jobs')
      .insert([
        {
          user_id: user.id,
          project_id: projectId || null,
          source_text: sourceText,
          source_language: sourceLang,
          target_languages: JSON.stringify(targetLanguages),
          content_type: contentType || 'other',
          status: 'processing',
        },
      ])
      .select()
      .single();

    if (jobError) {
      console.error('Error creating job record:', jobError);
      return NextResponse.json(
        { error: 'Failed to create localization job' },
        { status: 500 }
      );
    }

    // Process the localization
    let localizationResult;
    try {
      localizationResult = await localizeContentMultiple(localizationRequest);
    } catch (error) {
      // Update job status to failed
      await db
        .from('localization_jobs')
        .update({
          status: 'failed',
          error_message: error instanceof Error ? error.message : 'Unknown error',
        })
        .eq('id', jobData.id);

      return NextResponse.json(
        { error: 'Failed to process localization request' },
        { status: 500 }
      );
    }

    // Update the job record with results
    const { error: updateError } = await db
      .from('localization_jobs')
      .update({
        status: 'completed',
        results: localizationResult.results,
        tokens_used: localizationResult.tokensUsed,
        completed_at: new Date().toISOString(),
      })
      .eq('id', jobData.id);

    if (updateError) {
      console.error('Error updating job record:', updateError);
    }

    // Update usage tracking
    const { data: usageData } = await db
      .from('usage_tracking')
      .select('*')
      .eq('user_id', user.id)
      .eq('billing_period_start', new Date(new Date().getFullYear(), new Date().getMonth(), 1).toISOString().split('T')[0])
      .single();

    if (usageData) {
      await db
        .from('usage_tracking')
        .update({
          localizations_count: (usageData.localizations_count || 0) + 1,
          tokens_used: (usageData.tokens_used || 0) + localizationResult.tokensUsed,
          api_calls_count: (usageData.api_calls_count || 0) + 1,
        })
        .eq('id', usageData.id);
    } else {
      const today = new Date();
      const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);
      const endOfMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0);

      await db.from('usage_tracking').insert([
        {
          user_id: user.id,
          localizations_count: 1,
          tokens_used: localizationResult.tokensUsed,
          api_calls_count: 1,
          billing_period_start: startOfMonth.toISOString().split('T')[0],
          billing_period_end: endOfMonth.toISOString().split('T')[0],
        },
      ]);
    }

    return NextResponse.json({
      success: true,
      jobId: jobData.id,
      results: localizationResult.results,
      tokensUsed: localizationResult.tokensUsed,
    });
  } catch (error) {
    console.error('API error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
