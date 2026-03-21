import React from "react";
import Button from "./components/Button";
import Form from "./components/Form";
import CardList from "./components/CardList";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Frontend Testing Demo</h1>

      <h2>Button Test</h2>
      <Button text="Click Me" onClick={() => alert("Clicked!")} />

      <h2>Form Test</h2>
      <Form />

      <h2>Card List Test</h2>
      <CardList loading={false} error={false} data={["Item 1", "Item 2"]} />
    </div>
  );
}

export default App;