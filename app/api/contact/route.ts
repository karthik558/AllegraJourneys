import { NextRequest, NextResponse } from 'next/server'
import { EnquiryService } from '@/lib/supabase-enquiry-service'

export const runtime = 'edge'

export async function POST(request: NextRequest) {
  try {
    const data = await request.json()
    
    const result = await EnquiryService.createEnquiry(data)
    
    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 400 }
      )
    }
    
    return NextResponse.json({ 
      success: true, 
      data: result.enquiry,
      message: 'Enquiry submitted successfully' 
    })
  } catch (error) {
    console.error('Contact API error:', error)
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    )
  }
}