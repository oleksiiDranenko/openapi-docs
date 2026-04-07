import type { OpenAPIV3 } from "openapi-types"

export type OpenApiType = OpenAPIV3.Document

export type OpenApiDetectionResult = {
  standard: "OPENAPI" | "SWAGGER"
  version: string
}

export type OpenApiVersionClass = {}
