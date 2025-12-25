import { OpenAPIHono } from '@hono/zod-openapi'
import { Env } from '../../types'
import models from './models'
import generate from './generate'
import audio from './audio'

const app = new OpenAPIHono<{ Bindings: Env }>()

app.route('/models', models)
app.route('/generate', generate)
app.route('/audio', audio)

export default app
