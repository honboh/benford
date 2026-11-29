function getFirstDigit(text) {
  for (const char of text) {
    if (char >= '1' && char <= '9') {
      return Number(char)
    }

    if (char == '0' || char == '.' || char == '-' || char == ' ') {
      continue
    }

    return null
  }

  return null
}

export function calculate(text) {
  const counts = [0, 0, 0, 0, 0, 0, 0, 0, 0]
  let total = 0

  const lines = text.split('\n')

  for (const line of lines) {
    const columns = line.replaceAll(';', ',').split(',')
    const lastColumn = columns[columns.length - 1]

    const digit = getFirstDigit(lastColumn)

    if (digit != null) {
      counts[digit - 1] = counts[digit - 1] + 1
      total = total + 1
    }
  }

  const data = []

  for (let digit = 1; digit <= 9; digit++) {
    let percent = 0
    if (total > 0) {
      percent = (counts[digit - 1] / total) * 100
    }

    const benford = Math.log10(1 + 1 / digit) * 100

    data.push({
      digit: digit,
      data: Math.round(percent * 10) / 10,
      benford: Math.round(benford * 10) / 10,
    })
  }

  return { data: data, total: total }
}
