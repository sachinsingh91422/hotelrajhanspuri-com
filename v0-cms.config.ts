import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'
export default defineConfig({ collections: { rooms: defineCollection({ label: 'Rooms', body: false, titleField: 'title', schema: z.object({ title: z.string(), size: z.string(), description: fields.textarea(), features: z.array(z.string()), image: fields.image().optional(), enquiryLabel: z.string().optional(), enquiryMessage: fields.textarea().optional() }) }) } })
