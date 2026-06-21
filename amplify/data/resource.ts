import { a, defineData, type ClientSchema } from '@aws-amplify/backend'

const schema = a.schema({
  Capture: a
    .model({
      userId: a.string().required(),
      username: a.string().required(),
      birdId: a.string().required(),
      locality: a.string().required(),
      photoKey: a.string(),
      capturedAt: a.datetime().required(),
    })
    .authorization((allow) => [allow.publicApiKey()]),
})

export type Schema = ClientSchema<typeof schema>

export const data = defineData({
  schema,
  authorizationModes: {
    defaultAuthorizationMode: 'apiKey',
    apiKeyAuthorizationMode: {
      expiresInDays: 365,
    },
  },
})
