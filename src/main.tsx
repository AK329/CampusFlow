import Admin from "./Admin";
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
  const mobile = hash === "#mobile" || (innerWidth < 760 && hash !== "#admin");
  return (
    <>
      <div hidden={mobile}>
        <Admin />
      </div>
      {mobile && (
        <>
          <App />
          {innerWidth >= 760 && (
            <a className="fixed left-6 top-6 text-blue-700" href="#admin">
              Back to dashboard
            </a>
          )}
        </>
      )}
    </>
  );
}
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <Workspace />
  </React.StrictMode>,
);
