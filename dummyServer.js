import express from 'express'
import cors from 'cors'

const app = express()
app.use(cors())
app.use(express.json())

// These serverside values will be the default theme for clubs
let database = {
  primary: 'oklch(0.6 0.2 250)',
  secondary: 'oklch(0.65 0.15 200)',
  accent: 'oklch(0.75 0.18 85)'
}

app.get('/api/colors', (req, res) => {
  res.json(database)
})

app.post('/api/colors', (req, res) => {
  database = req.body
  res.json(database)
})

app.listen(3001, () => {})
