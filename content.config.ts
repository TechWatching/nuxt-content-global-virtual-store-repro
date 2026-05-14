import { defineCollection, defineContentConfig, z } from '@nuxt/content'

export default defineContentConfig({
  collections: {
    posts: defineCollection({
      type: 'data',
      source: 'posts/*.yml',
      schema: z.object({
        title: z.string()
      })
    })
  }
})
