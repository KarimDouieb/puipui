import { defineStorage } from '@aws-amplify/backend'

export const storage = defineStorage({
  name: 'pioupiouPhotos',
  access: (allow) => ({
    'photos/*': [allow.guest.to(['read', 'write'])],
  }),
})
