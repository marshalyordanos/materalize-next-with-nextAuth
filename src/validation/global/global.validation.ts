import { any, number, object, optional, string } from 'valibot'

// Generic API response format used across the app.
// It matches the backend shape: { statusCode, message, _metadata, data, errors? }
export const ApiResponseSchema = object({
  statusCode: number(),
  message: string(),
  _metadata: optional(object({})),
  data: optional(any()),
  // Backend sometimes returns validation details under `errors` for 400 responses.
  // Keep it permissive and let UI decide how to display.
  errors: optional(any()),
})

