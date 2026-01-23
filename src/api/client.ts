import type { AnalyzeReport, AnalyzeRequest, ApiError } from './types'
import { analyzeMock } from './mock/analyzer'

export async function analyzeSite(request: AnalyzeRequest): Promise<AnalyzeReport> {
  try {
    return await analyzeMock(request)
  } catch (error) {
    throw error as ApiError
  }
}

