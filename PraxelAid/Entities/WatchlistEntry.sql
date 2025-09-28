{
  "name": "WatchlistEntry",
  "type": "object",
  "properties": {
    "suspect_phone": {
      "type": "string",
      "description": "Reported scammer phone number"
    },
    "suspect_upi": {
      "type": "string",
      "description": "Reported scammer UPI ID"
    },
    "suspect_name": {
      "type": "string",
      "description": "Reported scammer name"
    },
    "scam_type": {
      "type": "string",
      "enum": [
        "UPI_fraud",
        "loan_app",
        "job_scam",
        "romance_scam",
        "investment_fraud",
        "other"
      ]
    },
    "report_count": {
      "type": "number",
      "default": 1,
      "description": "Number of reports for this suspect"
    },
    "verified": {
      "type": "boolean",
      "default": false,
      "description": "Whether entry is verified by moderator"
    },
    "status": {
      "type": "string",
      "enum": [
        "pending",
        "verified",
        "flagged",
        "removed"
      ],
      "default": "pending"
    },
    "case_id": {
      "type": "string",
      "description": "Associated case ID"
    },
    "description": {
      "type": "string",
      "description": "Brief description of the scam method"
    }
  },
  "required": [
    "scam_type",
    "description"
  ]
}