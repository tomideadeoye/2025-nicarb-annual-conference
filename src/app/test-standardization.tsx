'use client'

import React, { useEffect } from 'react'
import { lawFirmMappings } from '../data/lawFirmMappings'
import { standardizeLawFirmName, handleMultipleLawFirms } from '../lib/utils'

export default function TestStandardization() {
  useEffect(() => {
    const testCases = [
      "Agbaje Agbaje & Co. (now taken over by Prime Solicitors)",
      "Agbaje Agbaje & Co",
      "Agbaje & Agbaje & Co",
      "Agbaje Agbaje & Co.",
      "Agbaje%20Agbaje%20%26%20Co." // This is the URL decoded version
    ]

    console.log("Testing standardization:")
    testCases.forEach((testCase, index) => {
      // For the URL encoded case, we need to decode it first
      const decoded = testCase === "Agbaje%20Agbaje%20%26%20Co." ? decodeURIComponent(testCase) : testCase
      const standardized = standardizeLawFirmName(decoded, lawFirmMappings)
      console.log(`Test ${index + 1}: "${testCase}" -> "${decoded}" -> "${standardized}"`)
    })
  }, [])

  return (
    <div>
      <h1>Testing Standardization</h1>
      <p>Check the console for results</p>
    </div>
  )
}