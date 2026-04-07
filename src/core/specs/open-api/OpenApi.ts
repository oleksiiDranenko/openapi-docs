import type { OpenApiVersionClass } from "./types/openApiVersion"
import { detectOpenApiVersion } from "./utils/detectVersion"
import { OpenApi3 } from "./versions/OpenApi-3"

export class OpenApi {
  private version: OpenApiVersionClass

  constructor(obj: any) {
    this.version = this.detectVersion(obj)
  }

  private detectVersion(spec: any) {
    const openApiVersion = detectOpenApiVersion(spec)

    switch (openApiVersion.version) {
      case "3.0.0":
        return new OpenApi3(spec)
      default:
        return new Error(`Version '${openApiVersion}' is not supported`)
    }
  }
}
