import { useState } from 'react'
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend } from 'recharts'
import { calculate, getColumnNames } from './benford.js'
import './App.css'

function App() {
  const [text, setText] = useState('')
  const [column, setColumn] = useState(null)
  const columnNames = getColumnNames(text)

  let selectedColumn = column
  if (selectedColumn == null || selectedColumn >= columnNames.length) {
    selectedColumn = columnNames.length - 1
  }

  const result = calculate(text, selectedColumn)

  function loadText(content) {
    setText(content)
    setColumn(null)
  }

  async function handleFile(event) {
    const file = event.target.files[0]
    const content = await file.text()
    loadText(content)
  }

  async function loadExample() {
    const response = await fetch('/populace.csv')
    const content = await response.text()
    loadText(content)
  }

  return (
    <div className="app">
      <h1>Benfordův zákon</h1>

      <div className="card">
        <h2>1. Vlož data</h2>

        <div className="buttons">
          <label className="button">
            Nahrát CSV
            <input type="file" accept=".csv" onChange={handleFile} hidden />
          </label>
          <button onClick={loadExample}>Ukázková data</button>
          <button onClick={() => loadText('')}>Vymazat</button>
        </div>

        <textarea
          rows={10}
          value={text}
          onChange={(event) => setText(event.target.value)}
          placeholder="Sem vlož CSV. První řádek = názvy sloupců."
        />

        {text != '' && (
          <p>
            Sloupec s čísly:{' '}
            <select value={selectedColumn} onChange={(event) => setColumn(Number(event.target.value))}>
              {columnNames.map((name, index) => (
                <option key={index} value={index}>
                  {name}
                </option>
              ))}
            </select>
          </p>
        )}

        <p>
          Počet čísel: <strong>{result.total}</strong>
        </p>
      </div>

      {result.total > 0 && (
        <div className="card">
          <h2>2. Výsledek</h2>

          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={result.data}>
              <XAxis dataKey="digit" />
              <YAxis unit=" %" />
              <Tooltip />
              <Legend />
              <Bar dataKey="percent" name="Tvoje data (%)" fill="royalblue" />
              <Bar dataKey="benford" name="Benfordův zákon (%)" fill="coral" />
            </BarChart>
          </ResponsiveContainer>

          <table>
            <thead>
              <tr>
                <th>Číslice</th>
                <th>Počet</th>
                <th>Tvoje data</th>
                <th>Benford</th>
              </tr>
            </thead>
            <tbody>
              {result.data.map((row) => (
                <tr key={row.digit}>
                  <td>{row.digit}</td>
                  <td>{row.count}</td>
                  <td>{row.percent} %</td>
                  <td>{row.benford} %</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {text != '' && result.total == 0 && (
        <p className="warning">Ve vybraném sloupci nejsou čísla, vyber jiný.</p>
      )}
    </div>
  )
}

export default App
