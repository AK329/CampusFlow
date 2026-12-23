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
  Phone,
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
const types = ["All categories", "Electronics", "Personal items", "Cards", "Other"];
const initialItems = [
  ["Student ID", "Cards", "Main Library", "Lost near the printers.", ""],
  ["Navy jacket", "Personal items", "West Hall", "Left in the lecture theatre.", ""],
  [
    "Wireless earbuds",
    "Electronics",
    "Main Library",
    "White charging case at the study desks.",
    "",
  ],
  ["Canvas backpack", "Personal items", "Dining Commons", "Blue backpack with side pockets.", ""],
  ["Silver watch", "Personal items", "West Hall", "Near the stairs.", "Under Review"],
  ["USB drive", "Electronics", "Main Library", "Black flash drive.", "Approved"],
  ["Water bottle", "Personal items", "Dining Commons", "Insulated steel bottle.", "Rejected"],
].map(([title, kind, place, description, claim], id) => ({
  title,
  kind,
  place,
  description,
  claim,
  id,
  own: false,
  side: id < 2 ? "Lost" : "Found",
  photo: "",
  date: `May ${18 - id}`,
}));
function Description({ label = "Description" }) {
  return (
    <label>
      {label}
      <textarea name="Description" required rows={3} />
    </label>
  );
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
  const [tab, setTab] = useState("Lost"),
    [items, setItems] = useState(initialItems),
    [id, setId] = useState(0),
    [query, setQuery] = useState(""),
    [kind, setKind] = useState(types[0]),
    [area, setArea] = useState("All locations"),
    [location, setLocation] = useState(""),
    [number, setNumber] = useState(""),
    [securityNumber, setSecurityNumber] = useState("");
  const lab = cat === "Lab Equipment",
    places = ["All locations", ...new Set(items.map((x) => x.place))],
    current = items.find((x) => x.id === id)!,
    visible = items.filter((x) =>
      tab === "My claims"
        ? x.claim
        : x.side === tab &&
          (area === places[0] || x.place === area) &&
          (kind === types[0] || x.kind === kind) &&
          `${x.title} ${x.place} ${x.description}`
            .toLowerCase()
            .includes(query.trim().toLowerCase()),
    );
  const back: Record<string, string> = {
    "Item details": "Lost & Found",
    "Report item": "Lost & Found",
    "Claim item": "Item details",
    "Claim status": "Lost & Found",
  };
  const attachment = (
    <>
      <label>
        <Camera className="inline" /> {cat === "Security" ? "Photo evidence" : "Photo"} (optional)
        <input
          type="file"
          accept="image/*"
          onChange={(e) =>
            setPhoto(e.target.files?.[0] ? URL.createObjectURL(e.target.files[0]) : "")
          }
        />
      </label>
      {photo && <img src={photo} alt="Attachment" />}
    </>
  );
  function start(c: string) {
    setCat(c);
    setPhoto("");
    setLocation("");
    go(c === "Lost & Found" ? c : "Report");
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
            <button
              aria-label="Back"
              onClick={() => go(back[page] ?? (active === page ? "Home" : active))}
            >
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
        {page === "Lost & Found" && (
          <>
            <div className="flex gap-2 mb-3">
              {["Lost", "Found", "My claims"].map((x) => (
                <button
                  key={x}
                  className={
                    "flex-1 rounded-xl " +
                    (tab === x ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-700")
                  }
                  onClick={() => setTab(x)}
                >
                  {x}
                </button>
              ))}
            </div>
            {tab !== "My claims" && (
              <>
                <input
                  type="search"
                  placeholder="Search items or locations"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
                <div className="flex gap-2 mb-4">
                  {[types, places].map((list, i) => (
                    <select
                      key={i}
                      aria-label={i ? "Location" : "Category"}
                      value={i ? area : kind}
                      onChange={(e) => (i ? setArea : setKind)(e.target.value)}
                    >
                      {list.map((x) => (
                        <option key={x}>{x}</option>
                      ))}
                    </select>
                  ))}
                </div>
                <Button
                  onClick={() => {
                    setPhoto("");
                    go("Report item");
                  }}
                >
                  Report item
                </Button>
              </>
            )}
            <h2>{tab === "My claims" ? "Claim status" : tab + " items"}</h2>
            {!visible.length && <p>No matching items. Try another search or filter.</p>}
            {visible.map((x) => (
              <Card
                key={x.id}
                onClick={() => {
                  setId(x.id);
                  go(tab === "My claims" ? "Claim status" : "Item details");
                }}
              >
                <i>
                  <Search />
                </i>
                <div>
                  {x.title}
                  <small>
                    {x.place} · {x.date}
                  </small>
                  {x.claim && <Badge status={x.claim} />}
                </div>
              </Card>
            ))}
          </>
        )}
        {page === "Report item" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const d = new FormData(e.currentTarget),
                g = (k: string) => String(d.get(k));
              const item = {
                id: items.length,
                title: g("Item name"),
                side: g("Report as"),
                kind: g("Category"),
                place: g("Location"),
                date: g("Date"),
                description: g("Description"),
                photo,
                claim: "",
                own: true,
              };
              setItems([item, ...items]);
              setTab(item.side);
              setQuery("");
              setArea(places[0]);
              setKind(types[0]);
              setId(item.id);
              go("Item details");
            }}
          >
            <Field label="Report as" options={[tab, tab === "Lost" ? "Found" : "Lost"]} />
            <Field label="Item name" />
            <Field label="Category" options={types.slice(1)} />
            <Field label="Location" />
            <Field label="Date" type="date" />
            <Description />
            {attachment}
            <Button>Post item</Button>
          </form>
        )}
        {page === "Item details" && (
          <>
            <Badge status={current.side} />
            <h2>{current.title}</h2>
            <p>
              {current.kind} · {current.date}
            </p>
            {current.photo && <img src={current.photo} alt={current.title} />}
            <h2>{current.place}</h2>
            <p className="mb-5">{current.description}</p>
            {current.own ? (
              <Badge status="Your listing" />
            ) : (
              current.side === "Found" && (
                <Button onClick={() => go(current.claim ? "Claim status" : "Claim item")}>
                  {current.claim ? "View claim status" : "Claim item"}
                </Button>
              )
            )}
          </>
        )}
        {page === "Claim item" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setItems(items.map((x) => (x.id === id ? { ...x, claim: "Submitted" } : x)));
              go("Claim status");
            }}
          >
            <h2>{current.title}</h2>
            <Field label="Campus email" type="email" />
            <Field label="When did you lose it?" type="date" />
            <Description label="Describe unique marks or other proof of ownership" />
            <Button>Submit claim</Button>
          </form>
        )}
        {page === "Claim status" && (
          <>
            <h2>{current.title}</h2>
            <Badge status={current.claim} />
            <p className="my-5">
              {
                (
                  {
                    Submitted: "Your claim is waiting for review.",
                    "Under Review": "The lost property team is checking your proof of ownership.",
                    Approved:
                      "Bring your student or staff ID to the library service desk for collection.",
                    Rejected: "The identifying details did not match the item.",
                  } as Record<string, string>
                )[current.claim]
              }
            </p>
            <Button
              onClick={() => {
                setTab("My claims");
                go("Lost & Found");
              }}
            >
              My claims
            </Button>
          </>
        )}
        {page === "Report" && cat !== "Classroom" && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (emergency && ["Locating…", "Unavailable"].includes(location)) return;
              if (
                emergency &&
                !confirm("Confirm demo alert? No emergency services will be contacted.")
              )
                return;
              const d = new FormData(e.currentTarget),
                g = (k: string) => String(d.get(k));
              const item = {
                id: reports[0].id + 1,
                status: "Pending",
                date: "Today",
                photo,
                title: lab
                  ? g("Equipment") + " · " + g("Problem")
                  : g(emergency ? "Emergency type" : "Concern type"),
                place: lab
                  ? g("Lab") + " · Room " + g("Room")
                  : emergency
                    ? location || "Location not shared"
                    : g("Location"),
                priority: lab ? g("Urgency") : emergency ? "Urgent" : "Normal",
                description: lab ? "Asset tag: " + g("Asset tag") : g("Description"),
              };
              setReports([item, ...reports]);
              select(item);
              setFilter("All");
              go("Report submitted");
            }}
          >
            {emergency ? (
              <>
                <p>Demo alerts do not reach responders. For immediate help, call directly.</p>
                <a className="primary danger font-bold" href="tel:999">
                  <Phone />
                  Call 999
                </a>
                {securityNumber ? (
                  <a className="primary font-bold" href={"tel:" + securityNumber}>
                    <Phone />
                    Call Campus Security
                  </a>
                ) : (
                  <label>
                    Campus Security number
                    <input
                      type="tel"
                      placeholder="Enter verified campus number"
                      onChange={(e) => setNumber(e.target.value)}
                    />
                  </label>
                )}
                {!securityNumber && (
                  <button
                    type="button"
                    className="primary disabled:opacity-50"
                    disabled={!/^\+?[0-9 ]{3,18}$/.test(number.trim())}
                    onClick={() => setSecurityNumber(number.trim())}
                  >
                    Set Campus Security number
                  </button>
                )}
                <Field
                  label="Emergency type"
                  options={["Medical", "Fire", "Threat to safety", "Accident", "Other"]}
                />
                <Description />
                <label className="flex items-center justify-between">
                  Share location
                  <input
                    className="toggle"
                    role="switch"
                    type="checkbox"
                    checked={!!location}
                    onChange={(e) => {
                      if (!e.target.checked) {
                        setLocation("");
                        return;
                      }
                      setLocation("Locating…");
                      const fail = () =>
                        setLocation((old) => (old === "Locating…" ? "Unavailable" : old));
                      if (!navigator.geolocation) return fail();
                      navigator.geolocation.getCurrentPosition(
                        ({ coords }) =>
                          setLocation((old) =>
                            old === "Locating…"
                              ? coords.latitude.toFixed(5) + ", " + coords.longitude.toFixed(5)
                              : old,
                          ),
                        fail,
                        { timeout: 8000 },
                      );
                    }}
                  />
                </label>
                {location && (
                  <small>
                    {location === "Unavailable"
                      ? "Location unavailable. Turn off sharing and describe your location above."
                      : location}
                  </small>
                )}
              </>
            ) : lab ? (
              <>
                <Field label="Lab" />
                <Field label="Room" />
                <Field label="Equipment" />
                <Field
                  label="Problem"
                  options={["Damaged", "Not Working", "Missing", "Needs Maintenance"]}
                />
                <Field label="Asset tag" />
                <Field label="Urgency" options={["Normal", "Low", "High", "Urgent"]} />
              </>
            ) : (
              <>
                <p className="bg-blue-50 rounded-xl p-4">
                  Intended audience: you and Campus Security only. This demo keeps reports in this
                  browser session and does not send them to staff. Avoid sensitive evidence.
                </p>
                <Field
                  label="Concern type"
                  options={[
                    "Suspicious activity",
                    "Theft",
                    "Harassment",
                    "Unauthorized access",
                    "Vandalism",
                    "Other",
                  ]}
                />
                <Field label="Location" />
                <Description />
              </>
            )}
            {attachment}
            {!emergency || !["Locating…", "Unavailable"].includes(location) ? (
              <Button danger={emergency}>{emergency ? "Send Alert" : "Submit report"}</Button>
            ) : null}
          </form>
        )}
        {page === "Report" && cat === "Classroom" && (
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
