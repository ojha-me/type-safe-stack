from pydantic2ts import generate_typescript_defs

# Generate TypeScript types from Pydantic schemas
generate_typescript_defs("users.schemas", "../frontend/src/types/users/schemas.ts")