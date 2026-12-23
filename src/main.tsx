import Provider from "./Campus";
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
  const mobile = hash === "#mobile" || (innerWidth < 760 && hash !== "#admin");
  const [visited, visit] = React.useState(mobile);
  React.useEffect(() => {
    if (mobile) visit(true);
  }, [mobile]);
  return (
    <>
      <div hidden={mobile}>
        <Admin />
      </div>
      <div hidden={!mobile} className={mobile ? "contents" : ""}>
        <>
          {visited && <App />}
          {mobile && (
            <a
              className={
                innerWidth >= 760 ? "fixed left-6 top-6 text-blue-700" : "mx-auto text-blue-700"
              }
              href="#admin"
            >
              Back to dashboard
            </a>
          )}
        </>
      </div>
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
