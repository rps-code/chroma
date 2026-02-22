import express from 'express'
import cors from 'cors'
import fs from 'fs'
import path from 'path'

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

app.post('/api/colors/register', (req, res) => {
  const { keys, colors } = req.body

  // Simulating a DB update
  for (const key of keys) {
    database[key] = colors[key]
  }

  const cssPath = path.resolve('./app/assets/css/chroma.css')
  let css = fs.readFileSync(cssPath, 'utf-8')

  const newVars = keys.map(key => `  --color-${key}: ${colors[key]};`).join('\n')
  css = css.replace(/}\s*$/, `${newVars}\n}`)
  fs.writeFileSync(cssPath, css)

  res.json({ registered: keys })
})

app.listen(3001, () => console.log("Dummy API running.. and he's RUNNING FAST!? CATCH HIM :O"))
