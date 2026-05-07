import { useState } from "react";

function App() {

  const [name, setName] = useState("");
  const [feedback, setFeedback] = useState("");
  const [message, setMessage] = useState("");

  function submitForm(e) {

    e.preventDefault();

    // Validation
    if (name === "" || feedback === "") {
      setMessage("Please fill all fields");
      return;
    }

    setMessage("Feedback Submitted Successfully");

    // Clear fields
    setName("");
    setFeedback("");
  }

  return (
    <div>

      <h1>Student Feedback Form</h1>

      <form onSubmit={submitForm}>

        <input
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br /><br />

        <textarea
          placeholder="Enter Feedback"
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        />

        <br /><br />

        <button type="submit">
          Submit
        </button>

      </form>

      <h3>{message}</h3>

    </div>
  );
}

export default App;