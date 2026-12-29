import { useState } from "react";
import Controledcomponents from "./components/controledComponents";
import Uncontroledcomponents from "./components/UnControledComponentsUseRef";
import Uncontroledcomponentsuseref from "./components/UnControledComponentsUseRef";

function App() {
  return (
    <div>
      <Controledcomponents />
      <Uncontroledcomponents/>
      <Uncontroledcomponentsuseref/>
    </div>
  );
}

export default App;
