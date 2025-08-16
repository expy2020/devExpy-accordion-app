import Question from "./Question"

const Questions = ({questions, activeQuestion, toggleQuestion}) => {
  return (
    <section className="container">
      <div className="title">
        <h3>Frequently Asked Questions</h3>
        <div style={{ marginBottom: "2rem" }} 
        className="title-underline"></div>
      </div>
      <div>
        {questions.map((question) => {
          const { id } = question;
          return (
            <Question
              key={id}
              {...question}
              activeQuestion={activeQuestion}
              toggleQuestion={toggleQuestion}
            />
          );
        })}
      </div>
    </section>
  );
}
export default Questions