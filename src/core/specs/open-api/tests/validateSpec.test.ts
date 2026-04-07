import { expect, it } from "vitest"
import { validateSpec } from "../utils/validateSpec"
import validOpenApi3 from "./fixtures/validOpenApi3.json" assert { type: "json" }
import invalidOpenApi3 from "./fixtures/invalidOpenApi3.json" assert { type: "json" }

const validVersion = "3.0.0"
const invalidVersion = "1.0.0"

it("does not throw for a valid spec with valid version", () => {
  expect(() => validateSpec(validOpenApi3, validVersion)).not.toThrow()
})

it("throws for a valid spec with incalid version", () => {
  expect(() => validateSpec(invalidOpenApi3, invalidVersion)).toThrow()
})

it("throws for a invalid spec", () => {
  expect(() => validateSpec(invalidOpenApi3, validVersion)).toThrow()
})
