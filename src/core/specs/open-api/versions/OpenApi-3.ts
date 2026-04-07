import type { OpenAPIV3 } from "openapi-types"
import { validateSpec } from "../utils/validateSpec"

const openApiVersion = "3.0.0"

export class OpenApi3 {
  private spec: OpenAPIV3.Document

  constructor(obj: any) {
    this.validate(obj)
    this.spec = obj
  }

  private validate(obj: any) {
    validateSpec(obj, openApiVersion)
  }
}
