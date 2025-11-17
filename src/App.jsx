 import React from "react";

import Welcome from "./components/Welcome";
import FunMessage from "./components/FunMessage";
import Multi1 from "./components/Multi1";
import Multi2 from "./components/Multi2";
import Multi3 from "./components/Multi3";
import InlineStyled from "./components/InlineStyled";
import Conditional from "./components/Conditional";
import NestedParent from "./components/NestedParent";

import ClassOne from "./components/ClassOne";
import ClassTwo from "./components/ClassTwo";
import ClassThree from "./components/ClassThree";
import Counter from "./components/Counter";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>React Task Output</h1>

      <Welcome />
      <FunMessage />
      <Multi1 />
      <Multi2 />
      <Multi3 />

      <ClassOne />
      <ClassTwo />
      <ClassThree />

      <Counter />

      <InlineStyled />
      <Conditional />

      <NestedParent />
    </div>
  );
}

export default App;
