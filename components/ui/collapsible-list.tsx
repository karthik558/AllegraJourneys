"use client"

import React, { useState } from "react"
import { Button } from "@/components/ui/button"
import { ChevronDown, ChevronUp } from "lucide-react"

interface CollapsibleListProps {
  items: any[]
  renderItem: (item: any, index: number) => React.ReactNode
  emptyState: React.ReactNode
  initialShowCount?: number
  showAllText?: string
  showLessText?: string
}

export function CollapsibleList({ 
  items, 
  renderItem, 
  emptyState, 
  initialShowCount = 5,
  showAllText = "Show All",
  showLessText = "Show Less"
}: CollapsibleListProps) {
  const [showAll, setShowAll] = useState(false)
  
  const displayedItems = showAll ? items : items.slice(0, initialShowCount)
  const hasMore = items.length > initialShowCount

  return (
    <div className="space-y-4">
      {items.length === 0 ? (
        emptyState
      ) : (
        <>
          {displayedItems.map((item, index) => renderItem(item, index))}
          
          {hasMore && (
            <div className="flex justify-center pt-4 border-t border-border/20">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowAll(!showAll)}
                className="flex items-center gap-2"
              >
                {showAll ? (
                  <>
                    <ChevronUp className="w-4 h-4" />
                    {showLessText} ({items.length - initialShowCount} hidden)
                  </>
                ) : (
                  <>
                    <ChevronDown className="w-4 h-4" />
                    {showAllText} ({items.length - initialShowCount} more)
                  </>
                )}
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  )
}
