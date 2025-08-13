import Header from "./components/Header";
import InputForm from "./components/inputForm";
import ResultTable from "./components/ResultTable";
import {calculateInvestmentResults} from "./util/investment";

import { useState } from "react"

let INPUT_VALUES = {
  initialInvestment: 0,
  annualInvestment: 0,
  expectedReturn: 0,
  duration: 0
}

function App() {
  const [inputSystem, setInputSystem] = useState(INPUT_VALUES);

  function inputHandler(event) {
    setInputSystem(prevInputSystem => {
      let updatedInputSystem = {
        ...prevInputSystem,
        [event.target.name]: event.target.value,
      }

      return updatedInputSystem;
    })
  }

  console.log(inputSystem);

  let resultsData = calculateInvestmentResults(inputSystem);

  return (
    <div className="app-wrapper">
      <Header />
      <InputForm inputHandler={inputHandler} />
      <ResultTable results={resultsData} />
    </div>
  )
}

export default App
