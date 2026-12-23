import Provider, { useCampus } from "./Campus";
import Admin, { samples } from "./Admin";
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

function Workspace() {
  const [hash, setHash] = React.useState(location.hash);
  React.useEffect(() => {
    const update = () => setHash(location.hash);
    window.addEventListener("hashchange", update);
    return () => window.removeEventListener("hashchange", update);
  }, []);
  const { access } = useCampus();
  const panel = access && hash === "#admin";
  return (
    <>
      <div hidden={panel} className={panel ? "" : "contents"}>
        <App />
      </div>
      {panel && <Admin />}
    </>
  );
}
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Provider initial={samples}>
      <Workspace />
    </Provider>
  </React.StrictMode>,
);
