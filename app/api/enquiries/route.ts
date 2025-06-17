import { NextRequest, NextResponse } from 'next/server'
import { EnquiryService, CreateEnquiryData } from '@/lib/supabase-enquiry-service'

// Required for Cloudflare Pages deployment
export const runtime = 'edge'

export async function POST(request: NextRequest) {
  try {
    const body: CreateEnquiryData = await request.json()

    // Validate required fields
    if (!body.name || !body.email || !body.message || !body.service) {
      return NextResponse.json(
        { success: false, error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      return NextResponse.json(
        { success: false, error: 'Invalid email format' },
        { status: 400 }
      )
    }

    // Create the enquiry
    const result = await EnquiryService.createEnquiry(body)

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Your message has been received. We will get back to you soon!',
      enquiry: result.enquiry
    })

  } catch (error) {
    console.error('Error in enquiry API:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to process enquiry' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    
    const filters = {
      status: searchParams.get('status') as any,
      priority: searchParams.get('priority') as any,
      service: searchParams.get('service') || undefined,
      search: searchParams.get('search') || undefined,
      dateFrom: searchParams.get('dateFrom') || undefined,
      dateTo: searchParams.get('dateTo') || undefined,
    }

    // Remove undefined values
    Object.keys(filters).forEach(key => {
      if (filters[key as keyof typeof filters] === undefined || filters[key as keyof typeof filters] === null) {
        delete filters[key as keyof typeof filters]
      }
    })

    const result = await EnquiryService.getEnquiries(filters)

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      enquiries: result.enquiries
    })

  } catch (error) {
    console.error('Error fetching enquiries:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch enquiries' },
      { status: 500 }
    )
  }
}
