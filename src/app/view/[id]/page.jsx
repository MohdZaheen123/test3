'use client'
import { use } from 'react';
import { useState, useEffect } from 'react'
import { ArrowRight } from 'lucide-react'
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const Page = ({ params }) => {
  const { id: idx } = use(params);
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await fetch(`http://localhost:3001/api/${idx}`)
        if (!response.ok) throw new Error('Failed to fetch data')
        const result = await response.json()
        
        // Check if result has data
        if (!result || result.length === 0) {
          throw new Error('No data found for this ID')
        }
        
        const record = result[0]
        
        // Helper function to safely parse JSON
        const safeParse = (value) => {
          if (!value) return value
          try {
            return JSON.parse(value)
          } catch {
            return value // Return as-is if not valid JSON
          }
        }
        
        // Parse the JSON strings from the database
        const parsedData = {
          original: {
            title: record.original_title || '',
            bulletPoints: safeParse(record.original_bullet_points) || [],
            description: safeParse(record.original_description) || record.original_description || ''
          },
          optimized: {
            title: record.optimized_title || '',
            bulletPoints: safeParse(record.optimized_bullet_points) || [],
            description: safeParse(record.optimized_description) || record.optimized_description || '',
            keywords: safeParse(record.keywords) || []
          },
          asin: record.asin || ''
        }
        
        setData(parsedData)
      } catch (err) {
        console.error('Fetch error:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    if (idx) {
      fetchData()
    }
  }, [idx])

  const renderDescription = (description) => {
    if (typeof description === 'string') {
      return <p className="text-sm whitespace-pre-wrap">{description}</p>
    }
    
    if (typeof description === 'object') {
      return (
        <div className="space-y-2">
          {Object.entries(description).map(([key, value]) => (
            <div key={key} className="text-sm">
              <span className="font-semibold">{key}:</span> {value}
            </div>
          ))}
        </div>
      )
    }
    
    return null
  }

  if (loading) {
    return (
      <div className="w-full max-w-7xl h-screen mx-auto py-10 flex items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="w-full max-w-7xl h-screen mx-auto py-10 flex items-center justify-center">
        <div className="text-red-500 text-lg">{error}</div>
      </div>
    )
  }

  if (!data) {
    return (
      <div className="w-full max-w-7xl h-screen mx-auto py-10 flex items-center justify-center">
        <div className="text-lg">No data found</div>
      </div>
    )
  }

  return (
    <div className="w-[95%] md:w-full max-w-7xl h-screen mx-auto py-10">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold mb-2">Optimization Details</h1>
        <Badge variant="secondary" className="text-sm">
          ASIN: {data.asin}
        </Badge>
      </div>

      <ResizablePanelGroup
        direction="horizontal"
        className="min-h-[600px] w-full rounded-lg border"
      >
        <ResizablePanel defaultSize={50} minSize={30}>
          <div className="h-full overflow-auto p-6">
            <h2 className="text-2xl font-bold mb-6">Original Listing</h2>
            
            <Card className="mb-4">
              <CardHeader>
                <CardTitle className="text-lg">Title</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">{data.original.title}</p>
              </CardContent>
            </Card>

            <Card className="mb-4">
              <CardHeader>
                <CardTitle className="text-lg">Bullet Points</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {data.original.bulletPoints.map((point, idx) => (
                    <li key={idx} className="text-sm flex gap-2">
                      <span className="text-gray-400">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Description</CardTitle>
              </CardHeader>
              <CardContent>
                {renderDescription(data.original.description)}
              </CardContent>
            </Card>
          </div>
        </ResizablePanel>

        <ResizableHandle withHandle />

        <ResizablePanel defaultSize={50} minSize={30}>
          <div className="h-full overflow-auto p-6">
            <h2 className="text-2xl font-bold mb-6">AI Optimized Listing</h2>
            
            <Card className="mb-4">
              <CardHeader>
                <CardTitle className="text-lg">Optimized Title</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm font-medium text-green-700">{data.optimized.title}</p>
              </CardContent>
            </Card>

            <Card className="mb-4">
              <CardHeader>
                <CardTitle className="text-lg">Optimized Bullet Points</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {data.optimized.bulletPoints.map((point, idx) => (
                    <li key={idx} className="text-sm flex gap-2">
                      <span className="text-green-600">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="mb-4">
              <CardHeader>
                <CardTitle className="text-lg">Optimized Description</CardTitle>
              </CardHeader>
              <CardContent>
                {renderDescription(data.optimized.description)}
              </CardContent>
            </Card>

            {data.optimized.keywords && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">SEO Keywords</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {data.optimized.keywords.map((keyword, idx) => (
                      <Badge key={idx} variant="secondary" className="text-xs">
                        {keyword}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  )
}

export default Page