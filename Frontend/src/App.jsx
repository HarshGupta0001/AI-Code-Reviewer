import { useState } from 'react'
import markdownit from 'markdown-it'
import "highlight.js/styles/github-dark.css"
import axios from 'axios'
import './App.css'

const md = new markdownit({
  html: true,
  linkify: true,
  typographer: true
})

function App() {
  const [code, setCode] = useState(`function sum() {\n  return 1 + 1\n}`)
  const [review, setReview] = useState('')

  async function reviewCode() {
    try {
      setReview("Reviewing code... please wait.")
      const response = await axios.post('http://localhost:3000/ai/get-review', { code })
      setReview(response.data)
    } catch (error) {
      console.error("Error:", error)
      setReview("### Error: Backend connected nahi hai.")
    }
  }

  return (
    <>
      <main>
        <div className="left">
          <div className="code">
            <textarea
              value={code}
              onChange={e => setCode(e.target.value)}
              spellCheck={false}
              style={{
                fontFamily: '"Fira Code", "Fira Mono", monospace',
                fontSize: 16,
                height: "100%",
                width: "100%",
                backgroundColor: "#0c0c0c",
                color: "#fff",
                border: "none",
                outline: "none",
                resize: "none",
                padding: "10px",
                boxSizing: "border-box",
                borderRadius: "0.7rem"
              }}
            />
          </div>
          <div onClick={reviewCode} className="review">
            Review Code
          </div>
        </div>
        <div className="right">
          <div
            className="markdown-content"
            dangerouslySetInnerHTML={{ __html: md.render(review || "Review result yahan dikhega...") }}
          />
        </div>
      </main>
    </>
  )
}

export default App