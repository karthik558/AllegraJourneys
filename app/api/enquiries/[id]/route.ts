import { NextRequest, NextResponse } from 'next/server'
import { EnquiryService, UpdateEnquiryData } from '@/lib/supabase-enquiry-service'

export const runtime = 'edge'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const result = await EnquiryService.getEnquiry(params.id)

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      enquiry: result.enquiry
    })

  } catch (error) {
    console.error('Error fetching enquiry:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to fetch enquiry' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const body: UpdateEnquiryData = await request.json()

    const result = await EnquiryService.updateEnquiry(params.id, body)

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      enquiry: result.enquiry
    })

  } catch (error) {
    console.error('Error updating enquiry:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to update enquiry' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const result = await EnquiryService.deleteEnquiry(params.id)

    if (!result.success) {
      return NextResponse.json(
        { success: false, error: result.error },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: 'Enquiry deleted successfully'
    })

  } catch (error) {
    console.error('Error deleting enquiry:', error)
    return NextResponse.json(
      { success: false, error: 'Failed to delete enquiry' },
      { status: 500 }
    )
  }
}
