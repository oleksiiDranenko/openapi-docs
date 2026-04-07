import type { OpenApiDetectionResult } from "../types/openApiVersion"
import { SUPPORTED_VERSIONS } from "../versions/supportedVersions"

export const detectOpenApiVersion = (spec: any): OpenApiDetectionResult => {
  if (spec.openapi && typeof spec.openapi === "string") {
    if (!SUPPORTED_VERSIONS.includes(spec.openapi)) {
      throw new Error(`Version '${spec.openapi}' is not supported`)
    }
    return { standard: "OPENAPI", version: spec.openapi }
  }

  if (spec.swagger && typeof spec.swagger === "string") {
    if (!SUPPORTED_VERSIONS.includes(spec.swagger)) {
      throw new Error(`Version '${spec.swagger}' is not supported`)
    }
    return { standard: "SWAGGER", version: spec.swagger }
  }

  throw new Error("Not a valid OpenAPI or Swagger document")
}
