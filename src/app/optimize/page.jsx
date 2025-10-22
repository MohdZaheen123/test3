'use client'

import { useState } from 'react'
import { Sparkles, Zap, TrendingUp, Shield, ArrowRight, Star, ShoppingBag } from 'lucide-react'
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/ui/resizable"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"


const Page = () => {
  const [asin, setAsin] = useState('')
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!asin.trim()) {
      setError('Please enter an ASIN number')
      return
    }

    setLoading(true)
    setError('')
    
    try {
      const response = await fetch(`http://localhost:3001/api/optimize/${asin}`)
      if (!response.ok) throw new Error('Failed to fetch data')
      
      const result = await response.json()
      console.log(result)
      setData(result)
    } catch (err) {
      setError('Failed to fetch listing data. Please try again.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  const renderDescription = (desc) => {
    if (typeof desc === 'string') {
      return <p className="text-sm text-gray-700 whitespace-pre-line">{desc}</p>
    }
    return (
      <div className="space-y-1">
        {Object.entries(desc).map(([key, value]) => (
          <p key={key} className="text-sm">
            <span className="font-medium">{key}:</span> {value}
          </p>
        ))}
      </div>
    )
  }

  return (
    <div className="w-[95%] md:w-full max-w-7xl h-screen mx-auto py-10">
      <form onSubmit={handleSubmit} className="flex w-full max-w-md items-center gap-2 mx-auto my-10">

            <div className="w-full mx-auto mb-8 ">
              <div className="flex gap-3 p-2 bg-white rounded-2xl shadow-2xl border border-gray-200">
                <Input
                  type="text"
                  placeholder="Enter ASIN (e.g., B0FCML66W9)"
                  value={asin}
                  onChange={(e) => setAsin(e.target.value.toUpperCase())}
                  disabled={loading}
                  className="border-0 text-lg focus-visible:ring-0 focus-visible:ring-offset-0 w-full"
                  maxLength={10}
                />
                <Button 
                  disabled={loading}
                  type="submit" 
                  size="lg"
                  className="bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-700 hover:to-orange-600 text-white px-8"
                >
                  Optimize Now
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </div>
      </form>

      {error && (
        <div className="text-red-500 text-center mb-4">{error}</div>
      )}

      {data && (
        <ResizablePanelGroup
          direction="horizontal"
          className="min-h-[600px] w-full rounded-lg border"
        >
          <ResizablePanel defaultSize={50} minSize={30}>
            <div className="h-full overflow-auto p-6">
              <h2 className="text-2xl font-bold mb-6">Your Listing</h2>
              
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
                        <span dangerouslySetInnerHTML={{ __html: point }} />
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
      )}
    </div>
  )
}

export default Page