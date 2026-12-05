// Demo helper: downloads a tiny placeholder text file so "Download" buttons really do something.
export function downloadPlaceholder(filename, description = 'Demo file') {
  const blob = new Blob([`${description}\n\nThis is a placeholder file from the NovaLearn+ demo.\n`], { type: 'text/plain' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename.replace(/\.[a-z]+$/i, '') + '.txt'
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}
