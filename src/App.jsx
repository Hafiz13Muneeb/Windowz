import React from "react";
import Desktop from "./Pages/Desktop/Desktop";
import { AppProvider } from "./components/context";

const App = () => {
  return (
    <AppProvider>
      <Desktop />
    </AppProvider>
  );
};

export default App;