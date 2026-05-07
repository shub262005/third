// import { BrowserRouter,Route,Routes,Link } from "react-router-dom";
// import Home from "./components/Home";
// import About from "./components/About";
// import Contact from "./components/Contact";
// import Help from "./components/Help";
// function App(){
//   return(
//     <BrowserRouter>
//     <nav>
//       <Link to="/">Home</Link>
//       <Link to="/About">About</Link>
//       <Link to="/Contact">Contact</Link>
//       <Link to="/Help">Help</Link>
//     </nav>
//     <Routes>
//       <Route path="/" element={<Home/>}></Route>
//       <Route path="/About" element={<About/>}></Route>
//       <Route path="/Contact" element={<Contact/>}></Route>
//       <Route path="/Help" element={<Help/>}></Route>
//     </Routes>
//     </BrowserRouter>
//   )  
// }

// export default App;
import { useState } from "react";

function App() {

  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const [expenses, setExpenses] = useState(
    JSON.parse(localStorage.getItem("expenses")) || []
  );

  // Add Expense
  function addExpense() {

    if (title === "" || amount === "") {
      return;
    }

    const newExpense = {
      title,
      amount
    };

    const updatedExpenses = [...expenses, newExpense];

    setExpenses(updatedExpenses);

    localStorage.setItem(
      "expenses",
      JSON.stringify(updatedExpenses)
    );

    setTitle("");
    setAmount("");
  }

  // Calculate Total
  const total = expenses.reduce(
    (sum, item) => sum + Number(item.amount),
    0
  );

  return (
    <div>
      <h1>Expense Tracker</h1>

      <input
        type="text"
        placeholder="Expense Name"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br /><br />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <br /><br />

      <button onClick={addExpense}>
        Add Expense
      </button>

      <hr />

      <h2>Total: ₹{total}</h2>

      {
        expenses.map((item, index) => (
          <h3 key={index}>
            {item.title} - ₹{item.amount}
          </h3>
        ))
      }

    </div>
  );
}

export default App;