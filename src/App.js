import { Route, Routes } from "react-router-dom";
import Form from "./Compoentes/Form";
import Tableformate from "./Compoentes/Tableformate";



function App() {
  return (
    <div className="App">

      <Routes>
        <Route path="/" element={<Form/>} />
        <Route path="/users" element={<Tableformate/>} />
      </Routes>

    </div>
  );
}

export default App;
