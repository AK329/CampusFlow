import { useState } from "react";
import {
  House,
  ClipboardList,
  Bell,
  UserRound,
  GraduationCap,
  Siren,
  Search,
  Microscope,
  Presentation,
  ShieldCheck,
  ChevronRight,
  ArrowLeft,
  Megaphone,
  Wifi,
  Signal,
  BatteryFull,
  CircleCheck,
  Camera,
} from "lucide-react";
const tabs = ["Home", "My Reports", "Notifications", "Profile"],
  categories = ["Lost & Found", "Lab Equipment", "Classroom", "Security"],
  stages = ["Pending", "Verified", "Assigned", "In Progress", "Resolved", "Closed", "Rejected"];
const notices = [
  [
    "Library hours extended",
    "2 hours ago",
    "The main library will stay open until midnight Monday through Friday during finals.",
  ],
  [
    "North gate maintenance",
    "Yesterday",
    "Use the east entrance while the north gate is closed for repairs this weekend.",
  ],
  ["Campus Wi-Fi upgrade", "3 days ago", "Expect brief interruptions Sunday between 6 and 8 AM."],
];
const samples = [
  "Projector not working",
  "Missing student ID",
  "Loose microscope lens",
  "Broken door lock",
  "Flickering ceiling lights",
  "Found backpack",
  "Projector issue",
].map((title, i) => ({
  title,
  id: 2048 - i,
  status: stages[[3, 0, 1, 2, 4, 5, 6][i]],
  place: [
    "West Hall · Floor 2 · Room 204",
    "Main Library",
    "Science Center · Lab 3",
    "East Hall · 105",
    "West Hall · 310",
    "Dining Commons",
    "West Hall · 204",
  ][i],
  date: `May ${18 - i}`,
  priority: i ? "Normal" : "High",
  description: [
    "The projector powers on but the screen stays blank even with the HDMI cable connected.",
    "Lost my ID near the printers.",
    "The objective lens on station 6 is loose.",
    "The side door will not lock.",
    "Two lights near the window keep flashing.",
    "Blue backpack left at the front desk.",
    "No image on the screen.",
  ][i],
  photo: i ? "" : "/class.png",
}));
function Button({ children, onClick, danger = false }: any) {
  return (
    <button className={"primary " + (danger ? "danger" : "")} onClick={onClick}>
      {children}
    </button>
  );
}
function Card({ children, onClick }: any) {
  return (
    <button className="card" onClick={onClick}>
      {children}
      <ChevronRight size={18} color="#8290a6" />
    </button>
  );
}
function Field({ label, options, type = "text" }: any) {
  return (
    <label>
      {label}
      {options ? (
        <select name={label}>
          {options.map((x: string) => (
            <option key={x}>{x}</option>
          ))}
        </select>
      ) : (
        <input required name={label} type={type} />
      )}
    </label>
  );
}
function Badge({ status }: any) {
  return <span className="badge">{status}</span>;
}
export default function App() {
  const [page, go] = useState("Home"),
    [cat, setCat] = useState("Classroom"),
    [reports, setReports] = useState(samples),
    [r, select] = useState(samples[0]),
    [filter, setFilter] = useState("All"),
    [notice, setNotice] = useState(notices[0]),
    [name, setName] = useState("Alex Morgan"),
    [role, setRole] = useState("Student"),
    [photo, setPhoto] = useState("");
  const auth = ["Login", "Register"].includes(page),
    emergency = cat === "Emergency",
    active =
      page === "Report Details"
        ? "My Reports"
        : page === "Announcement"
          ? "Notifications"
          : tabs.includes(page)
            ? page
            : "Home";
  function start(c: string) {
    setCat(c);
    setPhoto("");
    go("Report");
  }
  function details(item: typeof r) {
    select(item);
    go("Report Details");
  }
  const announcements = notices.map((n) => (
    <Card
      key={n[0]}
      onClick={() => {
        setNotice(n);
        go("Announcement");
      }}
    >
      <i>
        <Megaphone />
      </i>
      <div>
        {n[0]}
        <small>{n[1]}</small>
      </div>
    </Card>
  ));
  return (
    <article>
      <header>
        9:41 <Signal className="ml-auto" />
        <Wifi />
        <BatteryFull />
      </header>
      <main key={page}>
        {page === "Home" || auth ? (
          <div className="brand">
            <GraduationCap size={33} strokeWidth={2.4} />
            CampusFlow
            {!auth && (
              <button className="avatar" onClick={() => go("Profile")}>
                {name
                  .split(" ")
                  .map((x) => x[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </button>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-3 mb-5">
            <button aria-label="Back" onClick={() => go(active === page ? "Home" : active)}>
              <ArrowLeft />
            </button>
            <h1>{page === "Report" ? cat + " Report" : page}</h1>
          </div>
        )}
        {page === "Home" && (
          <>
            <section>
              <h1>Hi, {name.split(" ")[0]}!</h1>
              <p>What would you like to report?</p>
              <svg
                viewBox="0 0 150 100"
                className="campus"
                fill="#e6f0ff"
                stroke="#8eb8ff"
                strokeWidth="1.4"
              >
                <circle cx="88" cy="65" r="53" fill="#f0f6ff" stroke="none" />
                <path d="M23 95V55H137V95ZM50 95V46H111V95M42 46L80 23L119 46ZM80 23V4l18 4-18 5M10 96H149" />
                <circle cx="80" cy="37" r="4" fill="white" />
                {[30, 40, 119, 129].map((x) => (
                  <path key={x} d={`M${x} 62v8m0 7v8`} strokeWidth="4" />
                ))}
                {[55, 69, 84, 99].map((x) => (
                  <rect key={x} x={x} y="51" width="6" height="38" fill="white" />
                ))}
                <path d="M44 95v-5h73v5M16 95V78M140 95V76" />
                <g fill="#bad5ff">
                  <ellipse cx="16" cy="72" rx="9" ry="15" />
                  <ellipse cx="140" cy="68" rx="9" ry="19" />
                </g>
              </svg>
            </section>
            <Button danger onClick={() => start("Emergency")}>
              <Siren size={28} />
              Emergency
              <ChevronRight className="ml-auto" />
            </Button>
            <h2>Report an issue</h2>
            <div className="grid grid-cols-2 gap-3">
              {categories.map((c, i) => {
                const Icon = [Search, Microscope, Presentation, ShieldCheck][i];
                return (
                  <button className="tile" key={c} onClick={() => start(c)}>
                    <i>
                      <Icon size={25} />
                    </i>
                    {c}
                  </button>
                );
              })}
            </div>
            <h2>
              Campus announcements<button onClick={() => go("Notifications")}>View all</button>
            </h2>
            {announcements.slice(0, 2)}
          </>
        )}
        {page === "Notifications" && announcements}
        {page === "Announcement" && (
          <>
            <h2>{notice[0]}</h2>
            <small>{notice[1]}</small>
            <p>{notice[2]}</p>
          </>
        )}
        {page === "Report" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget),
                get = (k: string) => String(data.get(k));
              const item = {
                id: reports[0].id + 1,
                title: get("Issue type"),
                description: get("Description"),
                place: get("Building") + " · Floor " + get("Floor") + " · Room " + get("Room"),
                priority: get("Priority"),
                photo,
                date: "Today",
                status: "Pending",
              };
              setReports([item, ...reports]);
              select(item);
              setFilter("All");
              go("Report submitted");
            }}
          >
            {emergency && (
              <p>
                Demo only. This will not alert responders. For immediate danger, call local
                emergency services.
              </p>
            )}
            <Field label="Building" />
            <div className="flex gap-3">
              <Field label="Floor" />
              <Field label="Room" />
            </div>
            <Field
              label="Issue type"
              options={
                cat === "Classroom"
                  ? ["Projector not working", "Lighting", "Furniture", "Air conditioning", "Other"]
                  : undefined
              }
            />
            <label>
              Description
              <textarea name="Description" required rows={3} />
            </label>
            <Field label="Priority" options={emergency ? ["Urgent"] : ["Normal", "High", "Low"]} />
            <label>
              <Camera className="inline" /> Photo (optional)
              <input
                type="file"
                accept="image/*"
                onChange={(e) =>
                  setPhoto(e.target.files?.[0] ? URL.createObjectURL(e.target.files[0]) : "")
                }
              />
            </label>
            {photo && <img src={photo} alt="Attachment" />}
            <Button danger={emergency}>{emergency ? "Submit demo report" : "Submit report"}</Button>
          </form>
        )}
        {page === "Report submitted" && (
          <div className="text-center mt-20">
            <CircleCheck size={76} className="mx-auto text-blue-600 mb-6" />
            <h1>Report ID: CF-{r.id}</h1>
            <p className="mb-6">Your report is pending review.</p>
            <Button onClick={() => details(r)}>View report</Button>
          </div>
        )}
        {page === "My Reports" && (
          <>
            <select
              aria-label="Filter by status"
              className="mb-4"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              {["All", ...stages].map((x) => (
                <option key={x} value={x}>
                  {x === "All" ? "All statuses" : x}
                </option>
              ))}
            </select>
            {reports
              .filter((x) => filter === "All" || filter === x.status)
              .map((x) => (
                <Card key={x.id} onClick={() => details(x)}>
                  <div>
                    {x.title}
                    <small>
                      CF-{x.id} · {x.date}
                    </small>
                    <Badge status={x.status} />
                  </div>
                </Card>
              ))}
          </>
        )}
        {page === "Report Details" && (
          <>
            <Badge status={r.status} />
            <h2>{r.title}</h2>
            <p>
              CF-{r.id} · {r.date} · {r.priority} priority
            </p>
            {r.photo && <img src={r.photo} alt={r.title} />}
            <h2>{r.place}</h2>
            <p>{r.description}</p>
            <h2>Status timeline</h2>
            {(r.status === "Rejected"
              ? ["Pending", "Rejected"]
              : stages.slice(0, stages.indexOf(r.status) + 1)
            ).map((s) => (
              <div className="flex gap-3 py-2" key={s}>
                <CircleCheck color="#1762ed" />
                {s}
              </div>
            ))}
            {r.status === "Rejected" && (
              <p>Reason: Duplicate of an existing maintenance request for room 204.</p>
            )}
          </>
        )}
        {page === "Profile" && (
          <>
            <h2>{name}</h2>
            <p className="mb-6">{role}</p>
            <Button onClick={() => go("Login")}>Log out</Button>
          </>
        )}
        {auth && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              setName(String(data.get("Name") || "Alex Morgan"));
              setRole(String(data.get("Role") || "Student"));
              go("Home");
            }}
          >
            <h1>{page}</h1>
            <p>Demo only. Use sample credentials.</p>
            {page === "Register" && (
              <>
                <Field label="Name" />
                <Field label="Role" options={["Student", "Teacher", "Staff"]} />
              </>
            )}
            <Field label="Campus email" type="email" />
            <Field label="Password" type="password" />
            <Button>{page}</Button>
            <button
              type="button"
              className="text-blue-700"
              onClick={() => go(page === "Login" ? "Register" : "Login")}
            >
              {page === "Login" ? "Register" : "Login"}
            </button>
          </form>
        )}
      </main>
      {!auth && (
        <nav>
          {tabs.map((t, i) => {
            const Icon = [House, ClipboardList, Bell, UserRound][i];
            return (
              <button key={t} className={active === t ? "active" : ""} onClick={() => go(t)}>
                <Icon />
                {t}
              </button>
            );
          })}
        </nav>
      )}
      <footer />
    </article>
  );
}
