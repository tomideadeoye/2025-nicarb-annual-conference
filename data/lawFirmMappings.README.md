# Law Firm Name Standardization

This document explains how law firm names are standardized in the application to ensure consistency across reports and documentation.

## Overview

The system uses a mapping file (`lawFirmMappings.json`) to standardize variations of law firm names. This ensures that regardless of how a law firm's name is entered in the data (e.g., "Punuka Attorneys", "Punuka Attorneys & Solicitors", "Punuka"), it will always be displayed as the standardized name ("Punuka Attorneys").

## File Structure

The `lawFirmMappings.json` file contains two main sections:

1. `mappings`: An object where each key is the standardized name, and the value is an array of variations that should map to that standardized name.
2. `defaultMappings`: Special mappings for edge cases.

Example:
```json
{
  "mappings": {
    "Punuka Attorneys": [
      "Punuka Attorneys",
      "Punuka Attorneys & Solicitors",
      "Punuka",
      "Punuka Attorneys."
    ]
  },
  "defaultMappings": {
    "Not Specified": "Not Specified"
  }
}
```

## How It Works

The system uses the `standardizeLawFirmName` utility function which:

1. Takes an input law firm name
2. Looks for it in the mappings
3. Returns the standardized name if a match is found
4. Returns the original name if no match is found
5. Returns "Not Specified" for empty or null inputs

## Adding New Mappings

To add a new law firm mapping:

1. Identify the standardized name (usually the most complete version)
2. Add all known variations to the array for that standardized name

Example:
```json
{
  "mappings": {
    "Standard Law Firm Name": [
      "Standard Law Firm Name",
      "Variation 1",
      "Variation 2"
    ]
  }
}
```

## Maintenance

When you encounter a new variation of a law firm name in the data:

1. Check if it already exists in the mappings
2. If not, add it to the appropriate standardized name's array
3. If it's a completely new law firm, create a new entry with the most complete name as the standardized name

## Testing

The standardization function is tested with comprehensive test cases in `src/lib/utils.comprehensive.test.ts`. Run the tests to verify that all mappings work correctly:

```bash
npx ts-node src/lib/utils.comprehensive.test.ts
```