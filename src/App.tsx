import { useCampus } from "./Campus";
import University, { Language, departments, useText } from "./University";
import {
  Status as Badge,
  CategoryIcon,
  SoundSetting,
  feedback,
  EmergencyButton,
  Skeleton,
} from "./Feedback";
import { useState, useEffect, useId, useRef, type FormEvent } from "react";
import {
  House,
  ClipboardList,
  Bell,
  UserRound,
  Search,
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
  place:
    [
      "West Hall · Floor 2 · Room 204",
      "Main Library",
      "Science Center · Lab 3",
      "East Hall · 105",
      "West Hall · 310",
      "Dining Commons",
      "West Hall · 204",
    ][i] + " (Sample)",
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
  const tr = useText();
  return (
    <button className={"primary " + (danger ? "danger" : "")} onClick={onClick}>
      {typeof children === "string" ? tr(children) : children}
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
function Connection() {
  const tr = useText();
  const [offline, setOffline] = useState(!navigator.onLine);
  useEffect(() => {
    const update = () => setOffline(!navigator.onLine);
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);
  return offline ? (
    <p role="status" className="bg-blue-50 rounded-xl p-3 mb-3">
      {tr(
        "No internet connection. You can still use this demo. Changes stay in this session only.",
      )}
    </p>
  ) : null;
}
function Control({ name, type = "text" }: { name: string; type?: string }) {
  const tr = useText();
  const [error, setError] = useState("");
  const id = useId();
  function check(el: HTMLInputElement | HTMLTextAreaElement, show = true) {
    const message = !el.value.trim()
      ? "This field is required."
      : el.validity.typeMismatch
        ? "Enter a valid email address."
        : el.validity.rangeOverflow
          ? "Choose today or an earlier date."
          : "";
    el.setCustomValidity(tr(message));
    if (show) setError(tr(message));
  }
  const props = {
    name,
    required: true,
    "aria-invalid": !!error,
    "aria-describedby": error ? id : undefined,
    onInvalid: (e: FormEvent<HTMLInputElement | HTMLTextAreaElement>) => check(e.currentTarget),
    onBlur: (e: FormEvent<HTMLInputElement | HTMLTextAreaElement>) => check(e.currentTarget),
    onChange: (e: FormEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      check(e.currentTarget, !!error),
  };
  const now = new Date();
  const today = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
  return (
    <>
      {type === "textarea" ? (
        <textarea {...props} rows={3} />
      ) : (
        <input {...props} type={type} max={type === "date" ? today : undefined} />
      )}
      {error && (
        <small id={id} role="alert" className="font-semibold text-blue-800">
          {error}
        </small>
      )}
    </>
  );
}
function Photo({ src, alt }: { src: string; alt: string }) {
  const tr = useText();
  const [state, setState] = useState("loading"),
    [attempt, retry] = useState(0);
  if (state === "error")
    return (
      <div role="alert">
        <p>{tr("Could not load the photo.")}</p>
        <button
          className="text-blue-700"
          onClick={() => {
            retry(attempt + 1);
            setState("loading");
          }}
        >
          {tr("Try again")}
        </button>
      </div>
    );
  return (
    <>
      {state === "loading" && <Skeleton />}
      <img
        key={attempt}
        src={src}
        alt={alt}
        onLoad={() => setState("ready")}
        onError={() => setState("error")}
      />
    </>
  );
}
function Attachment({
  label,
  photo,
  setPhoto,
}: {
  label: string;
  photo: string;
  setPhoto: (value: string) => void;
}) {
  const tr = useText();
  const [message, setMessage] = useState("");
  return (
    <>
      <label>
        <Camera className="inline" /> {tr(label)} ({tr("optional")})
        <input
          type="file"
          accept="image/*"
          onChange={async (e) => {
            const input = e.currentTarget,
              file = input.files?.[0];
            setPhoto("");
            setMessage("");
            input.setCustomValidity("");
            if (!file) return;
            input.setCustomValidity("Wait for the photo to load.");
            setMessage("Loading photo…");
            const url = URL.createObjectURL(file);
            const image = new Image();
            image.src = url;
            try {
              await image.decode();
              if (input.isConnected && input.files?.[0] === file) {
                setPhoto(url);
                setMessage("");
                input.setCustomValidity("");
                return;
              }
            } catch {
              if (input.isConnected && input.files?.[0] === file) {
                input.value = "";
                input.setCustomValidity("");
                setMessage(
                  "Could not open this photo. Choose a different image or continue without one.",
                );
              }
            }
            URL.revokeObjectURL(url);
          }}
        />
      </label>
      {message === "Loading photo…" ? <Skeleton /> : message && <p role="alert">{tr(message)}</p>}
      {photo && <img src={photo} alt="Attachment" />}
    </>
  );
}
function Field({ label, options, type = "text" }: any) {
  const tr = useText();
  return (
    <label>
      {tr(label)}
      {options ? (
        <select name={label}>
          {options.map((x: string) => (
            <option key={x} value={x}>
              {tr(x)}
            </option>
          ))}
        </select>
      ) : (
        <Control name={label} type={type} />
      )}
    </label>
  );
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
  place: place + " (Sample)",
  description,
  claim,
  id,
  own: false,
  side: id < 2 ? "Lost" : "Found",
  photo: "",
  date: `May ${18 - id}`,
}));
function Description({ label = "Description" }) {
  const tr = useText();
  return (
    <label>
      {tr(label)}
      <Control name="Description" type="textarea" />
    </label>
  );
}
export default function App() {
  const { user } = useCampus();
  const [bn, setBn] = useState(false);
  const [splash, show] = useState(true);
  useEffect(() => {
    const id = setTimeout(() => show(false), 1450);
    return () => clearTimeout(id);
  }, []);
  return (
    <Language.Provider value={bn}>
      {splash ? (
        <article className="splash">
          <University />
        </article>
      ) : (
        <Mobile key={user?.email} bn={bn} setBn={setBn} />
      )}
    </Language.Provider>
  );
}
function Mobile({ bn, setBn }: { bn: boolean; setBn: (value: boolean) => void }) {
  const tr = useText();
  const { user, accounts, setAccounts, login, access } = useCampus();
  const [error, showError] = useState("");
  const name = user?.name || "",
    role = user?.role || "";
  const [page, setPage] = useState(user ? "Home" : "Login"),
    [cat, setCat] = useState("Classroom"),
    [chosen, select] = useState(samples[0]),
    [filter, setFilter] = useState("All"),
    [notice, setNotice] = useState<string[]>([]),
    [photo, setPhoto] = useState("");
  const { reports: all, save, announcements: posted } = useCampus();
  const notices = posted
    .filter((n) => n[1] === "Everyone" || n[1] === (role === "Student" ? "All students" : "Staff"))
    .map((n) => [n[0], n[2], n[3]]);
  const submitted = all
    .filter((x) => x.owner === user?.email)
    .map((x) => ({
      ...x,
      id: Number(x.id.slice(3)),
      place: [x.building, x.room].filter(Boolean).join(" · "),
      date: "Today",
      description: x.description || "",
      photo: x.photo || "",
    }));
  const reports = [...submitted, ...samples];
  const currentReport = submitted.find((x) => x.id === chosen.id);
  const r = currentReport ?? chosen;
  const nextId = Number(all[0].id.slice(3)) + 1;
  function submit(item: typeof chosen) {
    const [building, ...parts] = item.place.split(" · ");
    save([
      {
        ...item,
        id: "CF-" + item.id,
        category: cat,
        building,
        room: parts.join(" · "),
        owner: user?.email,
        user: name,
        age: 0,
        team: "",
        reason: "",
      },
      ...all,
    ]);
  }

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
    [department, setDepartment] = useState(user?.department || "CSE");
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
  const trail = useRef<string[]>([]);
  function go(next: string) {
    if (next === page) return;
    if (next === "Home" || next === "Login") trail.current = [];
    else if (
      !["Report", "Report item", "Claim item"].includes(page) ||
      !["Report submitted", "Item details", "Claim status"].includes(next)
    )
      trail.current.push(page);
    setPage(next);
  }
  function previous() {
    showError("");
    setPage(trail.current.pop() || (user ? "Home" : "Login"));
  }
  const attachment = (
    <Attachment
      label={cat === "Security" ? "Photo evidence" : "Photo"}
      photo={photo}
      setPhoto={setPhoto}
    />
  );
  const request = useRef(0);
  const locationFailed = ["Denied", "Unavailable"].includes(location);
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
  const privateFlow = emergency || cat === "Security";
  const silent = privateFlow && ["Report", "Report submitted", "Report Details"].includes(page);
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
    <article
      lang={bn ? "bn" : "en"}
      onClickCapture={(e) => {
        if (!silent && (e.target as Element).closest("button.primary:not(.danger)")) feedback();
      }}
    >
      <header>
        9:41 <Signal className="ml-auto" />
        <Wifi />
        <BatteryFull />
      </header>
      <main key={page}>
        <Connection />
        {page === "Register" && (
          <button className="flex items-center gap-2" onClick={previous}>
            <ArrowLeft size={20} />
            {bn ? "ফিরুন" : "Back"}
          </button>
        )}
        {page === "Home" || auth ? (
          <div className="brand">
            <University logo={auth} />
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
          <div className="flex items-center gap-2 mb-6">
            <button aria-label="Back" onClick={previous}>
              <ArrowLeft size={20} />
              <span>{bn ? "ফিরুন" : "Back"}</span>
            </button>
            <h1>{page === "Report" ? tr(cat) + " " + tr("Report") : tr(page)}</h1>
          </div>
        )}
        {page === "Home" && (
          <>
            <section>
              <h1>
                {tr("Hi")}, {name.split(" ")[0]}!
              </h1>
              <p>{tr("What would you like to report?")}</p>
              <svg
                viewBox="0 0 150 100"
                className="campus"
                fill="#faeadf"
                stroke="#d39c7b"
                strokeWidth="1.4"
              >
                <circle cx="88" cy="65" r="53" fill="#fff6ef" stroke="none" />
                <path d="M23 95V55H137V95ZM50 95V46H111V95M42 46L80 23L119 46ZM80 23V4l18 4-18 5M10 96H149" />
                <circle cx="80" cy="37" r="4" fill="white" />
                {[30, 40, 119, 129].map((x) => (
                  <path key={x} d={`M${x} 62v8m0 7v8`} strokeWidth="4" />
                ))}
                {[55, 69, 84, 99].map((x) => (
                  <rect key={x} x={x} y="51" width="6" height="38" fill="white" />
                ))}
                <path d="M44 95v-5h73v5M16 95V78M140 95V76" />
                <g fill="#f2ceaf">
                  <ellipse cx="16" cy="72" rx="9" ry="15" />
                  <ellipse cx="140" cy="68" rx="9" ry="19" />
                </g>
              </svg>
            </section>
            <EmergencyButton open={() => start("Emergency")} />
            <h2>{tr("Report an issue")}</h2>
            <div className="grid grid-cols-2 gap-4">
              {categories.map((c) => {
                return (
                  <button className="tile" key={c} onClick={() => start(c)}>
                    <i>
                      <CategoryIcon name={c} />
                    </i>
                    {tr(c)}
                  </button>
                );
              })}
            </div>
            <h2>
              {tr("Campus announcements")}
              <button onClick={() => go("Notifications")}>{tr("View all")}</button>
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
                  {tr(x)}
                </button>
              ))}
            </div>
            {tab !== "My claims" && (
              <>
                <input
                  type="search"
                  placeholder={tr("Search items or locations")}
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
                        <option key={x} value={x}>
                          {tr(x)}
                        </option>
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
            <h2>{tr(tab === "My claims" ? "Claim status" : tab + " items")}</h2>
            {!visible.length && (
              <p>
                {tr(
                  tab === "My claims"
                    ? "No claims yet. Open a found item to submit a claim."
                    : "No matching items. Try another search or filter.",
                )}
              </p>
            )}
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
              submit({
                ...item,
                id: nextId,
                status: "Pending",
                priority: "Normal",
                title: item.side + ": " + item.title,
              });
              setItems([item, ...items]);
              setTab(item.side);
              setQuery("");
              setArea(places[0]);
              setKind(types[0]);
              feedback(true);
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
              {tr(current.kind)} · {current.date}
            </p>
            {current.photo && <Photo src={current.photo} alt={current.title} />}
            <h2>{current.place}</h2>
            <p className="mb-6">{current.description}</p>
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
              feedback(true);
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
              {tr(
                (
                  {
                    Submitted: "Your claim is waiting for review.",
                    "Under Review": "The lost property team is checking your proof of ownership.",
                    Approved:
                      "Bring your student or staff ID to the library service desk for collection.",
                    Rejected: "The identifying details did not match the item.",
                  } as Record<string, string>
                )[current.claim],
              )}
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
              if (emergency && location === "Locating…") return;
              if (
                emergency &&
                !confirm(tr("Confirm demo alert? No emergency services will be contacted."))
              )
                return;
              const d = new FormData(e.currentTarget),
                g = (k: string) => String(d.get(k));
              const item = {
                id: nextId,
                status: "Pending",
                date: "Today",
                photo,
                title: lab
                  ? g("Equipment") + " · " + g("Problem")
                  : g(emergency ? "Emergency type" : "Concern type"),
                place: lab
                  ? g("Lab") + " · Room " + g("Room")
                  : emergency
                    ? locationFailed
                      ? "Location not shared"
                      : location || "Location not shared"
                    : g("Location"),
                priority: lab ? g("Urgency") : emergency ? "Urgent" : "Normal",
                description: lab ? "Asset tag: " + g("Asset tag") : g("Description"),
              };
              submit(item);
              select(item);
              setFilter("All");
              if (!privateFlow) feedback(true);
              go("Report submitted");
            }}
          >
            {emergency ? (
              <>
                <p>
                  {tr("Demo alerts do not reach responders. For immediate help, call directly.")}
                </p>
                <a className="primary danger font-bold" href="tel:999">
                  <Phone />
                  {tr("Call 999")}
                </a>
                <a className="primary danger font-bold" href="tel:109">
                  <Phone />
                  {tr("Call 109")}
                </a>
                <button type="button" disabled className="campusSecurity">
                  <Phone />
                  <span>
                    {tr("Campus Security")}
                    <small>{tr("number to be added")}</small>
                  </span>
                </button>
                <Field
                  label="Emergency type"
                  options={["Medical", "Fire", "Threat to safety", "Accident", "Other"]}
                />
                <Description />
                <label className="flex items-center justify-between min-h-12">
                  {tr("Share location")}
                  <input
                    className="toggle"
                    role="switch"
                    type="checkbox"
                    checked={!!location && !locationFailed}
                    onChange={(e) => {
                      const token = ++request.current;
                      if (!e.target.checked) {
                        setLocation("");
                        return;
                      }
                      setLocation("Locating…");
                      const fail = (error?: GeolocationPositionError) =>
                        token === request.current &&
                        setLocation((old) =>
                          old === "Locating…"
                            ? error?.code === 1
                              ? "Denied"
                              : "Unavailable"
                            : old,
                        );
                      if (!navigator.geolocation) return fail();
                      navigator.geolocation.getCurrentPosition(
                        ({ coords }) =>
                          token === request.current &&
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
                  <small role="status">
                    {tr(
                      location === "Denied"
                        ? "Location permission denied. Allow location in site settings and switch sharing back on, or describe your location above."
                        : location === "Unavailable"
                          ? "Location unavailable. Switch sharing back on to retry or describe your location above."
                          : location,
                    )}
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
                  {bn ? (
                    "আপনি ও ডেমো অ্যাডমিন ড্যাশবোর্ড এই রিপোর্ট দেখতে পাবেন। এই ডেমোতে রিপোর্ট ব্রাউজারেই থাকে, কর্মীদের কাছে পাঠানো হয় না। সংবেদনশীল প্রমাণ দেবেন না।"
                  ) : (
                    <>
                      Visible to you and the demo admin dashboard. This demo keeps reports in this
                      browser session and does not send them to staff. Avoid sensitive evidence.
                    </>
                  )}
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
            {!emergency || !(location === "Locating…") ? (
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
                id: nextId,
                title: get("Issue type"),
                description: get("Description"),
                place: get("Building") + " · Floor " + get("Floor") + " · Room " + get("Room"),
                priority: get("Priority"),
                photo,
                date: "Today",
                status: "Pending",
              };
              submit(item);
              select(item);
              setFilter("All");
              if (!privateFlow) feedback(true);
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
            <div className="flex gap-4">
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
              {tr("Description")}
              <Control name="Description" type="textarea" />
            </label>
            <Field label="Priority" options={emergency ? ["Urgent"] : ["Normal", "High", "Low"]} />
            {attachment}
            <Button danger={emergency}>{emergency ? "Submit demo report" : "Submit report"}</Button>
          </form>
        )}
        {page === "Report submitted" && (
          <div className="text-center mt-20">
            <CircleCheck size={76} className="mx-auto successCheck mb-6" />
            <h1>
              {tr("Report ID")}: CF-{r.id}
            </h1>
            <p className="mb-6">{tr("Your report is pending review.")}</p>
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
                  {tr(x === "All" ? "All statuses" : x)}
                </option>
              ))}
            </select>
            {filter !== "All" && !reports.some((x) => x.status === filter) && (
              <>
                <p>{tr("No reports with this status.")}</p>
                <button className="text-blue-700" onClick={() => setFilter("All")}>
                  {tr("Show all reports")}
                </button>
              </>
            )}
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
              CF-{r.id} · {r.date} · {tr("Priority")}: {tr(r.priority)}
            </p>
            {r.photo && <Photo src={r.photo} alt={r.title} />}
            <h2>{r.place}</h2>
            <p>{r.description}</p>
            {currentReport?.team && (
              <p>
                {tr("Department")}: {currentReport.team}
              </p>
            )}
            <h2>{tr("Status timeline")}</h2>
            {(r.status === "Rejected"
              ? ["Pending", "Rejected"]
              : stages.slice(0, stages.indexOf(r.status) + 1)
            ).map((s, i) => (
              <div className="step" style={{ animationDelay: `${i * 40}ms` }} key={s}>
                <CircleCheck />
                {tr(s)}
              </div>
            ))}
            {r.status === "Rejected" && (
              <p>
                Reason:{" "}
                {currentReport?.reason ||
                  "Duplicate of an existing maintenance request for room 204 (Sample)."}
              </p>
            )}
          </>
        )}
        {page === "Profile" && (
          <>
            <h2>{name}</h2>
            <p className="mb-6">{tr(role)}</p>
            <label>
              {tr("Department")}
              <select
                className="mb-6"
                value={department}
                onChange={(e) => {
                  setDepartment(e.target.value);
                  setAccounts(
                    accounts.map((x) => (x === user ? { ...x, department: e.target.value } : x)),
                  );
                }}
              >
                {departments.map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </label>
            <fieldset className="mb-6">
              <legend className="font-semibold mb-2">{tr("Language")}</legend>
              <div className="flex gap-2">
                {["English", "বাংলা"].map((lang, i) => (
                  <button
                    key={lang}
                    aria-pressed={bn === !!i}
                    className={
                      "flex-1 rounded-xl " +
                      (bn === !!i ? "bg-blue-600 text-white" : "bg-blue-50 text-blue-700")
                    }
                    onClick={() => setBn(!!i)}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </fieldset>
            <SoundSetting />
            {access && (
              <Button onClick={() => (window.location.hash = "admin")}>Admin Panel</Button>
            )}
            <div className="mt-4" />
            <Button
              onClick={() => {
                window.location.hash = "mobile";
                login("");
              }}
            >
              Log out
            </Button>
          </>
        )}
        {auth && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              const email = String(data.get("Campus email")).trim().toLowerCase();
              const password = String(data.get("Password"));
              const existing = accounts.find((x) => x.email === email);
              if (page === "Register") {
                if (existing) return showError("Email already registered.");
                setAccounts([
                  ...accounts,
                  {
                    email,
                    password,
                    name: String(data.get("Name")),
                    role: "Student",
                    department: String(data.get("Department")),
                    demo: false,
                  },
                ]);
              } else if (!existing || password !== existing.password)
                return showError("Check your email and password.");
              window.location.hash = existing?.role === "Admin" ? "admin" : "mobile";
              login(email);
            }}
          >
            <h1>{tr(page)}</h1>
            <p>{tr("Demo only. Use sample credentials.")}</p>
            {page === "Register" && (
              <>
                <Field label="Name" />
                <Field label="Department" options={departments} />
              </>
            )}
            <Field label="Campus email" type="email" />
            <Field label="Password" type="password" />
            {error && <p role="alert">{error}</p>}
            <Button>{page}</Button>
            <button
              type="button"
              className="text-blue-700"
              onClick={() => {
                showError("");
                go(page === "Login" ? "Register" : "Login");
              }}
            >
              {tr(page === "Login" ? "Register" : "Login")}
            </button>
            {page === "Login" && (
              <div className="demo">
                <strong>Demo accounts</strong>
                <p>
                  Password: <b>demo123</b>
                </p>
                {accounts
                  .filter((x) => x.demo)
                  .map((x) => (
                    <div key={x.email}>
                      {x.email}
                      <b>{tr(x.role)}</b>
                    </div>
                  ))}
              </div>
            )}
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
                {tr(t)}
              </button>
            );
          })}
        </nav>
      )}
      <footer />
    </article>
  );
}
