import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

// These serverside values will be the default theme for clubs
let database = {
  primary: {
    oklch: 'oklch(0.6 0.2 250)',
    name: 'Primary',
    description: 'The main colour used for backgrounds and large elements.'
  },
  secondary: {
    oklch: 'oklch(0.65 0.15 200)',
    name: 'Secondary',
    description: 'The secondary colour used for accents and highlights.'
  },
  accent: {
    oklch: 'oklch(0.75 0.18 85)',
    name: 'Accent',
    description: 'The accent colour used for buttons and interactive elements.'
  }
}

app.get('/api/colors', (req, res) => {
  res.json(database)
})

app.post('/api/colors', (req, res) => {
  database = req.body
  res.json(database)
})

app.listen(3001, () => {})
