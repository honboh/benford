import { useState } from 'react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts'
import { calculate } from './benford.js'
import './App.css'

function App() {
  const [text, setText] = useState('')

  const result = calculate(text)

  async function handleFile(event) {
    const file = event.target.files[0]
    const content = await file.text()
    setText(content)
  }

  return (
    <div className="app">
      <h1>Benfordův zákon</h1>
      <p>Nahraj CSV soubor nebo ho vlož do pole. Čísla se berou z posledního sloupce.</p>

      <input type="file" accept=".csv" onChange={handleFile} />

      <textarea
        rows={10}
        value={text}
        onChange={(event) => setText(event.target.value)}
        placeholder="Sem vlož CSV"
      />

      <p>Počet čísel: {result.total}</p>

      {result.total > 0 && (
        <BarChart width={800} height={400} data={result.data}>
          <XAxis dataKey="digit" />
          <YAxis unit=" %" />
          <Tooltip />
          <Legend />
          <Bar dataKey="data" name="Tvoje data (%)" fill="royalblue" />
          <Bar dataKey="benford" name="Benfordův zákon (%)" fill="coral" />
        </BarChart>
      )}
    </div>
  )
}

export default App
