import OpenAPISchemaValidator from "openapi-schema-validator"

export const validateSpec = (spec: any, version: string) => {
  const validator = new OpenAPISchemaValidator({ version })
  const { errors } = validator.validate(spec)

  if (errors.length > 0) {
    throw new Error(
      `Invalid OpenAPI spec: ${errors.map((e) => e.message).join(", ")}`
    )
  }
}
