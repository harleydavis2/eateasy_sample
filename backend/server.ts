import { serve } from '@hono/node-server'
import app from './src/index'

const port = 4000
console.log(`Server is starting on port ${port}...`)

serve({
    fetch: app.fetch,
    port
})
