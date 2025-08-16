import { useState } from "react";
import { AiOutlineMinus, AiOutlinePlus } from "react-icons/ai";

const Question = ({ id, question, answer, activeQuestion, toggleQuestion }) => {

    const isActive = activeQuestion === id;

  return (
    <article className="question">
      <header>
        <h5>{question}</h5>
        <button className="question-btn" onClick={() => toggleQuestion(id)}>
          {isActive ? <AiOutlineMinus /> : <AiOutlinePlus />}
        </button>
      </header>
      {isActive && <p>{answer}</p>}
    </article>
  );
};
export default Question;
