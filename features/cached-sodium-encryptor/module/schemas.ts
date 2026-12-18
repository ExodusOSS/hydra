import { z } from '@exodus/zod'
import KeyIdentifier from '@exodus/key-identifier'

type KeyIdentifierLike = ConstructorParameters<typeof KeyIdentifier>[0] | KeyIdentifier

const keyIdentifierLikeSchema = z
  .custom<KeyIdentifierLike>((value) => KeyIdentifier.validate(value))
  .transform((value) => new KeyIdentifier(value))

// z.instanceof(Uint8Array) infers Uint8Array<ArrayBuffer> on TS 5.9, which rejects Buffer<ArrayBufferLike> at compile time
const bytesSchema = z.custom<Uint8Array>((value) => value instanceof Uint8Array, {
  message: 'Input not instance of Uint8Array',
})

export const keySourceSchema = z.strictObject({
  keyId: keyIdentifierLikeSchema,
  seedId: z.string(),
})

export const encryptSecretBoxParamsSchema = keySourceSchema.extend({
  data: bytesSchema,
  deriveSecret: z.boolean().optional(),
})

export const decryptSecretBoxParamsSchema = encryptSecretBoxParamsSchema

export const encryptBoxParamsSchema = keySourceSchema.extend({
  data: bytesSchema,
  toPublicKey: bytesSchema,
})

export const decryptBoxParamsSchema = keySourceSchema.extend({
  data: bytesSchema,
  fromPublicKey: bytesSchema,
})

export const validated =
  <S extends z.Schema, F extends (params: z.output<S>) => any>(
    fn: F,
    schema: S
  ): ((params: z.input<S>) => ReturnType<F>) =>
  (params: unknown) => {
    const parsed = schema.parse(params)
    return fn(parsed)
  }
