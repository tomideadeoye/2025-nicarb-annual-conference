'use client'

import React, { useEffect } from 'react'

export default function TestAgbaje() {
  useEffect(() => {
    // Test the specific case that's failing
    const urlName = "Agbaje%20Agbaje%20%26%20Co."
    const decoded = decodeURIComponent(urlName)
    console.log("URL parameter:", urlName)
    console.log("Decoded:", decoded)
    
    // Check if this matches the expected name
    const expected = "Agbaje Agbaje & Co."
    console.log("Expected:", expected)
    console.log("Match:", decoded === expected)
  }, [])

  return (
    <div>
      <h1>Testing Agbaje Name</h1>
      <p>Check the console for results</p>
    </div>
  )
}