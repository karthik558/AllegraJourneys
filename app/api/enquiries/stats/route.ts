import { NextRequest, NextResponse } from 'next/server'
import { EnquiryService } from '@/lib/supabase-enquiry-service'

export const runtime = 'edge'

export async function GET(request: NextRequest) {
  try {
    const result = await EnquiryService.getEnquiryStats()

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      stats: result.stats
    })

  } catch (error) {
    console.error('Error fetching enquiry stats:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch stats' },
      { status: 500 }
    )
  }
}
