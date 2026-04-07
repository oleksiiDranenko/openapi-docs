import { expect, it } from "vitest"
import { detectOpenApiVersion } from "../utils/detectVersion"
import validOpenApi3 from "./fixtures/validOpenApi3.json" assert { type: "json" }
import invalidOpenApiVersion from "./fixtures/invalidOpenApiVersion.json" assert { type: "json" }
import invalidSpec from "./fixtures/invalidSpec.json" assert { type: "json" }

it("should return 3.0.0 OpenAPI", () => {
  expect(detectOpenApiVersion(validOpenApi3)).toStrictEqual({
    standard: "OPENAPI",
    version: "3.0.0",
  })
})

it("should throw error on unsupported version", () => {
  expect(() => detectOpenApiVersion(invalidOpenApiVersion)).toThrow(
    /not supported/
  )
})

it("should throw error on invalid spec", () => {
  expect(() => detectOpenApiVersion(invalidSpec)).toThrow(
    "Not a valid OpenAPI or Swagger document"
  )
})
