import { useState } from 'react'
import faq from './data'
import Questions from './Questions'


function App() {
  const [questions, setQuestions] = useState(faq)
  const [activeQuestion, setActiveQuestion] = useState(null);

  const toggleQuestion = (id) => {
    setActiveQuestion(activeQuestion === id ? null : id);
  };

  return (
    <>
    <main>
    <Questions questions ={questions}
      activeQuestion={activeQuestion}
      toggleQuestion={toggleQuestion}
    />
    </main>
     
    </>
  )
}

export default App
