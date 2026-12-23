import { useCampus } from "./Campus";
import University, { departments } from "./University";
import { Status, CategoryIcon, feedback } from "./Feedback";
import { useState } from "react";
import {
  LayoutDashboard,
  ClipboardList,
  Users,
  Network,
  Building2,
  Monitor,
  Megaphone,
  Smartphone,
  PanelLeft,
  ChevronRight,
  Bell,
  CalendarDays,
  ChevronDown,
  Clock3,
  CircleCheck,
  LoaderCircle,
  ArrowRight,
  Download,
  ArrowLeft,
} from "lucide-react";
import "./admin.css";
const pages = [
  "Overview",
  "Reports",
  "Users",
  "Departments",
  "Buildings & Rooms",
  "Equipment",
  "Announcements",
];
const icons = [LayoutDashboard, ClipboardList, Users, Network, Building2, Monitor, Megaphone];
const categories = ["Classroom", "Lab Equipment", "Lost & Found", "Security", "Emergency"],
  colors = ["#ad5019", "#e59b62", "#475569", "#94a3b8", "#f9d1a6"],
  statuses = ["Pending", "Verified", "Assigned", "In Progress", "Resolved", "Closed", "Rejected"],
  priorities = ["Normal", "High", "Low", "Urgent"];
const people = [
    "Alex Morgan",
    "Priya Shah",
    "Daniel Kim",
    "Sophia Chen",
    "Marcus Reed",
    "Emily Carter",
    "James Wilson",
    "Nora Patel",
  ],
  teams = departments,
  buildings = [
    "West Hall",
    "Science Center",
    "Main Library",
    "East Hall",
    "Dining Commons",
    "Engineering Block",
  ].map((name) => name + " (Sample)");
const directories = [
  [
    ["Name", "Email", "Role", "Department"],
    ...people.map((n, i) => [
      n,
      n.toLowerCase().replace(" ", ".") + "@campus.edu",
      i < 3 ? "Student" : i === 4 ? "Teacher" : "Staff",
      teams[(i + 2) % teams.length],
    ]),
  ],
  [
    ["Department", "Lead", "Office", "Staff"],
    ...teams.map((t, i) => [
      t,
      people[(i + 3) % people.length],
      buildings[i % buildings.length],
      String(12 + i * 7),
    ]),
  ],
  [
    ["Building", "Room", "Type", "Capacity"],
    ...Array.from({ length: 18 }, (_, i) => [
      buildings[i % 6],
      [
        "204",
        "Lab 3",
        "Study 2",
        "105",
        "Main hall",
        "Lab 4",
        "310",
        "Lab 7",
        "Study 1",
        "210",
        "Kitchen",
        "Lab 1",
        "101",
        "Lab 2",
        "Study 4",
        "304",
        "Annex",
        "Lab 6",
      ][i] + " (Sample)",
      ["Lecture room", "Laboratory", "Study room", "Classroom", "Dining services", "Laboratory"][
        i % 6
      ],
      String(24 + i * 4),
    ]),
  ],
  [
    ["Equipment", "Asset tag", "Location", "Condition"],
    ...[
      "Epson projector",
      "Olympus microscope",
      "Dell workstation",
      "Digital oscilloscope",
      "3D printer",
      "Centrifuge",
    ].map((x, i) => [
      x,
      "EQ-10" + (22 + i),
      [
        "West Hall · 204",
        "Science Center · Lab 3",
        "Main Library · Study 2",
        "Engineering Block · Lab 4",
        "Engineering Block · Lab 1",
        "Science Center · Lab 7",
      ][i] + " (Sample)",
      i < 2 ? "Needs maintenance" : "Operational",
    ]),
  ],
];
const issues = [
  [
    "Projector not working",
    "Whiteboard damaged",
    "Air conditioning failure",
    "Loose desk leg",
    "Flickering ceiling lights",
  ],
  [
    "Microscope lens damaged",
    "Missing test leads",
    "Workstation won’t start",
    "Calibration needed",
  ],
  ["Lost student ID", "Found backpack", "Missing water bottle", "Found key ring"],
  ["Broken door lock", "Side gate left open", "Access card reader offline"],
  ["Smoke in stairwell", "Medical assistance needed"],
];
const day = (n: number) => new Date(Date.now() - n * 86400000),
  iso = (n: number) => day(n).toLocaleDateString("sv-SE"),
  date = (n: number) => day(n).toLocaleDateString("en-US", { month: "short", day: "numeric" });
const volumes = [
  19, 25, 16, 22, 31, 26, 15, 20, 28, 19, 24, 33, 29, 21, 18, 23, 30, 25, 13, 21, 26, 18, 32, 26,
  17, 24, 29, 21, 15, 22,
];
export const samples = Array.from({ length: 60 }, (_, age) =>
  Array.from({ length: volumes[age % 30] }, (_, j) => {
    const k = age * 37 + j,
      v = (k * 31 + age * 13) % 100,
      c = k < 5 ? [0, 1, 2, 3, 0][k] : v < 36 ? 0 : v < 61 ? 1 : v < 80 ? 2 : v < 94 ? 3 : 4,
      b = k < 5 ? k % 4 : c === 1 ? (k % 2 ? 1 : 5) : (j + age) % 6,
      s = k < 5 ? [0, 3, 4, 2, 1][k] : [0, 3, 2, 4, 5, 4, 1, 3, 4, 0, 4, 6, 4][(age + j * 3) % 13];
    return {
      age,
      title: issues[c][k < 4 ? 0 : k % issues[c].length],
      category: categories[c],
      building: buildings[b],
      priority: priorities[c === 4 ? 3 : k < 5 ? [1, 0, 2, 1, 0][k] : k % 3],
      status: statuses[s],
      user: people[k % 8],
      team: s >= 2 && s <= 5 ? teams[[0, 4, 3, 2, 2][c]] : "",
      reason: s === 6 ? "Duplicate of an open report." : "",
      room: ["204", "Lab 3", "Study 2", "105", "Main hall", "Lab 4"][b] + " (Sample)",
    };
  }),
)
  .flat()
  .map((x, i) => ({ ...x, id: "CF-" + (3842 - i) }));
export type Report = (typeof samples)[number] & {
  description?: string;
  photo?: string;
  owner?: string;
};
function curve(data: number[], w: number, h: number, max: number) {
  const dx = w / (data.length - 1);
  return data
    .map((n, i) => {
      const y = h - (n * h) / max;
      return i
        ? `C${(i - 0.55) * dx} ${h - (data[i - 1] * h) / max} ${(i - 0.45) * dx} ${y} ${i * dx} ${y}`
        : `M0 ${y}`;
    })
    .join(" ");
}
function Plot({ data, color, id }: { data: number[]; color: string; id: number }) {
  const big = id === 5,
    w = big ? 560 : 86,
    h = big ? 180 : 36,
    path = curve(data, w, h, big ? 40 : Math.max(...data) + 1);
  return (
    <svg className={big ? "plot" : "spark"} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none">
      <defs>
        <linearGradient id={"g" + id} x2="0" y2="1">
          <stop stopColor={color} stopOpacity=".22" />
          <stop offset="1" stopColor={color} stopOpacity=".01" />
        </linearGradient>
      </defs>
      <path d={path + ` V${h} H0Z`} fill={`url(#g${id})`} />
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth={big ? 2.8 : 2}
        vectorEffect="non-scaling-stroke"
      />
      {big &&
        data.map((v, i) => (
          <circle
            key={i}
            cx={(i * w) / (data.length - 1)}
            cy={h - (v * h) / 40}
            r="5"
            fill="transparent"
            stroke="transparent"
          >
            <title>
              {date(data.length - i - 1)}: {v} reports
            </title>
          </circle>
        ))}
    </svg>
  );
}
export default function Admin() {
  const { reports, save, announcements, publish, accounts, user, assign, canManage } = useCampus();
  const [drawer, setDrawer] = useState(false);
  const [page, setPage] = useState(0),
    [collapsed, collapse] = useState(false),
    [days, setDays] = useState(30),
    [selected, select] = useState(""),
    [filters, set] = useState<Record<string, string>>({}),
    [offset, skip] = useState(0),
    [popup, pop] = useState(false),
    [writing, write] = useState(false),
    [rejecting, reject] = useState(false);
  const r = reports.find((x) => x.id === selected),
    recent = reports.filter((x) => x.age < days),
    groups = [
      recent,
      ...["Pending", "In Progress", "Resolved"].map((s) => recent.filter((x) => x.status === s)),
    ],
    counts = categories.map((c) => recent.filter((x) => x.category === c).length),
    period = Array.from({ length: days }, (_, i) => days - i - 1),
    rows = reports.filter((x) =>
      Object.entries(filters).every(
        ([k, v]) =>
          !v ||
          (k === "search"
            ? Object.values(x).join(" ").toLowerCase().includes(v.toLowerCase())
            : k === "date"
              ? iso(x.age) === v
              : x[k as keyof Report] === v),
      ),
    ),
    directory =
      page === 2
        ? [
            directories[0][0],
            ...accounts.map((x) => [
              x.name + (x.demo ? " (Demo)" : ""),
              x.email,
              x.role,
              x.department,
            ]),
          ]
        : page === 6
          ? [["Title", "Audience", "Published", "Message"], ...announcements]
          : directories[page - 2];
  const [trail, setTrail] = useState<number[]>([]);
  function previous() {
    if (r) {
      select("");
      return;
    }
    if (writing) {
      write(false);
      return;
    }
    open(trail.at(-1) ?? 0, true);
  }
  function open(i: number, back = false) {
    if (back) setTrail(trail.slice(0, -1));
    else if (!i) setTrail([]);
    else if (i !== page) setTrail([...trail, page]);
    setDrawer(false);
    setPage(i);
    select("");
    set({});
    skip(0);
    pop(false);
    write(false);
    window.scrollTo(0, 0);
  }
  function change(k: string, v: string) {
    set({ ...filters, [k]: v });
    skip(0);
  }
  function update(status: string, team = r!.team, reason = "") {
    save(reports.map((x) => (x === r ? { ...x, status, team, reason } : x)));
    reject(false);
  }
  function download() {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob(
        [
          [
            "ID,Title,Category,Building,Priority,Status,Date",
            ...(page ? rows : recent).map((x) =>
              [x.id, x.title, x.category, x.building, x.priority, x.status, iso(x.age)]
                .map(
                  (value) => `"${/^[=+@-]/.test(value) ? "'" : ""}${value.replaceAll('"', '""')}"`,
                )
                .join(","),
            ),
          ].join("\n"),
        ],
        { type: "text/csv" },
      ),
    );
    a.download = "CampusFlow.csv";
    a.click();
    URL.revokeObjectURL(a.href);
  }
  let start = 0;
  const gradient = counts
    .map((n, i) => {
      const from = start;
      start += (100 * n) / recent.length;
      return `${colors[i]} ${from}% ${start - 0.45}%, white ${start - 0.45}% ${start}%`;
    })
    .join(",");
  const table = (
    <div className="panel scroll">
      <div className="panelhead">
        <strong>{page ? `${rows.length} reports` : "Recent reports"}</strong>
        {!page && (
          <button className="link" onClick={() => open(1)}>
            View all reports <ArrowRight />
          </button>
        )}
      </div>
      <table className="reportList">
        <thead>
          <tr>
            {["Report ID", "Issue", "Category", "Priority", "Status", "Date", ""].map((x) => (
              <th key={x}>{x}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {(page ? rows.slice(offset, offset + 12) : recent.slice(0, 6)).map((x) => (
            <tr
              key={x.id}
              onClick={() => {
                select(x.id);
                reject(false);
                window.scrollTo(0, 0);
              }}
            >
              <td>
                <button className="link">#{x.id}</button>
              </td>
              <td className="issue">{x.title}</td>
              <td>
                <span className="category">
                  <CategoryIcon name={x.category} />
                  {x.category}
                </span>
              </td>
              <td>
                <span className={"dot p" + priorities.indexOf(x.priority)} />
                {x.priority}
              </td>
              <td>
                <Status status={x.status} />
              </td>
              <td>
                {date(x.age)}, {day(x.age).getFullYear()}
              </td>
              <td>
                <ChevronRight />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {page === 1 && (
        <div className="pager">
          {rows.length
            ? `${offset + 1}–${Math.min(rows.length, offset + 12)} of ${rows.length}`
            : "No matching reports"}
          <button disabled={!offset} onClick={() => skip(offset - 12)}>
            Previous
          </button>
          <button disabled={offset + 12 >= rows.length} onClick={() => skip(offset + 12)}>
            Next
          </button>
        </div>
      )}
    </div>
  );
  return (
    <div
      onClickCapture={(e) => {
        if (
          !["Emergency", "Security"].includes(r?.category || "") &&
          (e.target as Element).closest("button.blueBtn")
        )
          feedback();
      }}
      className={"admin " + (drawer ? "drawer " : "") + (collapsed ? "mini" : "")}
    >
      {drawer && (
        <button className="shade" aria-label="Close menu" onClick={() => setDrawer(false)} />
      )}
      <aside>
        <div className="logo">
          <University />
        </div>
        {pages.map((p, i) => {
          const Icon = icons[i];
          return (
            <div key={p}>
              {[0, 2, 6].includes(i) && (
                <div className="groupname">
                  {i === 0 ? "Workspace" : i === 2 ? "Manage" : "Communication"}
                </div>
              )}
              <button
                title={p}
                className={(page === i && !r) || (i === 1 && r) ? "chosen" : ""}
                onClick={() => open(i)}
              >
                <Icon />
                <span>{p}</span>
              </button>
            </div>
          );
        })}
        <button
          className="mobilelink"
          title="Back to App"
          onClick={() => {
            open(0);
            location.hash = "mobile";
          }}
        >
          <Smartphone />
          <span>Back to App</span>
        </button>
      </aside>
      <div className="desk">
        <div className="toolbar">
          <button
            aria-label="Toggle sidebar"
            onClick={() =>
              matchMedia("(max-width:1060px)").matches ? setDrawer(true) : collapse(!collapsed)
            }
          >
            <PanelLeft />
            <span className="toolbarLabel">Menu</span>
          </button>
          <b />
          {(page !== 0 || r) && (
            <>
              <button onClick={previous}>
                <ArrowLeft />
                Back
              </button>
              <button onClick={() => open(0)}>Home</button>
            </>
          )}
          <span className="panelTitle">{r ? "Report details" : pages[page]}</span>
          <button className="alerts" aria-label="Notifications" onClick={() => pop(!popup)}>
            <Bell />
            <span className="toolbarLabel">Notifications</span>
          </button>
          <b />
          <div className="initials">
            {user?.name
              .split(" ")
              .map((x) => x[0])
              .join("")
              .slice(0, 2)}
          </div>
          <div className="identity">
            {user?.name}
            <small>{user?.role}</small>
          </div>
          {popup && (
            <div className="panel dropdown">
              <strong>Notifications</strong>
              {reports.slice(0, 3).map((x) => (
                <button
                  key={x.id}
                  onClick={() => {
                    select(x.id);
                    pop(false);
                    reject(false);
                  }}
                >
                  {x.id} · {x.title}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="content" key={r?.id || page}>
          <div className="heading">
            <div>
              <h1>{r ? "Report details" : pages[page]}</h1>
              <p>
                {r
                  ? r.id
                  : [
                      "Monitor campus reports and activity.",
                      "Review and manage campus issues.",
                      "Campus accounts and roles.",
                      "Academic departments at Varendra University.",
                      "Campus spaces and their capacity.",
                      "Track campus assets and condition.",
                      "Share updates with the campus community.",
                    ][page]}
              </p>
            </div>
            {r ? (
              <button className="outlineBtn" onClick={() => select("")}>
                <ArrowLeft />
                Back to {pages[page]}
              </button>
            ) : page < 2 ? (
              <>
                {!page && (
                  <div className="range">
                    <CalendarDays />
                    <select value={days} onChange={(e) => setDays(+e.target.value)}>
                      {[7, 14, 30].map((n) => (
                        <option key={n} value={n}>
                          Last {n} days
                        </option>
                      ))}
                    </select>
                    <ChevronDown />
                  </div>
                )}
                <button className="blueBtn" onClick={download}>
                  <Download />
                  Export CSV
                </button>
              </>
            ) : (
              page === 6 && (
                <button className="blueBtn" onClick={() => write(!writing)}>
                  {writing ? "Cancel" : "+ New announcement"}
                </button>
              )
            )}
          </div>
          {r ? (
            <div className="panel detail">
              <strong>{r.title}</strong>
              <Status status={r.status} />
              <p>
                {r.category} · {r.priority} priority · {r.building}
                {r.room && ", " + r.room}
              </p>
              <p>
                Reported by {r.user} on {iso(r.age)}
              </p>
              {r.description && <p>{r.description}</p>}
              {r.photo && <img width="360" src={r.photo} alt={r.title} />}
              {r.id === "CF-3842" && (
                <>
                  <p>The projector powers on but shows a blank screen when connected via HDMI.</p>
                  <img width="360" src="/class.png" alt="Classroom projector" />
                </>
              )}
              {r.reason && <p>Rejection reason: {r.reason}</p>}
              <p>Assigned department: {r.team || "Unassigned"}</p>
              <div className="actions">
                <button className="blueBtn" onClick={() => update("Verified")}>
                  Verify
                </button>
                <button className="outlineBtn" onClick={() => reject(!rejecting)}>
                  Reject
                </button>
                <select
                  aria-label="Assign department"
                  value=""
                  onChange={(e) => update("Assigned", e.target.value)}
                >
                  <option disabled value="">
                    Assign to…
                  </option>
                  {teams.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
                <select
                  aria-label="Change status"
                  value=""
                  onChange={(e) => update(e.target.value)}
                >
                  <option disabled value="">
                    Change status
                  </option>
                  {["Pending", "In Progress", "Resolved"].map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
                <button className="outlineBtn" onClick={() => update("Closed")}>
                  Close report
                </button>
              </div>
              {rejecting && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    update("Rejected", "", String(new FormData(e.currentTarget).get("reason")));
                  }}
                >
                  <input
                    required
                    pattern=".*\S.*"
                    name="reason"
                    placeholder="Reason for rejection"
                  />
                  <button className="blueBtn">Confirm rejection</button>
                </form>
              )}
            </div>
          ) : page === 0 ? (
            <>
              <div className="metrics">
                {groups.map((g, i) => {
                  const Icon = [ClipboardList, Clock3, LoaderCircle, CircleCheck][i],
                    color = ["#ad5019", "#b45309", "#ad5019", "#15803d"][i];
                  return (
                    <div className="panel metric" key={i}>
                      <div>
                        <em style={{ background: color + "14", color }}>
                          <Icon />
                        </em>
                        {["Total reports", "Pending", "In progress", "Resolved"][i]}
                      </div>
                      <div>
                        <strong>{g.length}</strong>
                        <Plot
                          color={color}
                          id={i}
                          data={period.slice(-12).map((n) => g.filter((x) => x.age === n).length)}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="charts">
                <div className="panel">
                  <div className="panelhead">
                    <strong>Report volume</strong>
                    <span>
                      <span className="dot" />
                      Reports
                    </span>
                  </div>
                  <div className="graph">
                    {[40, 30, 20, 10, 0].map((n) => (
                      <div key={n} style={{ top: 100 - 2.5 * n + "%" }}>
                        <span>{n}</span>
                      </div>
                    ))}
                    <Plot
                      data={period.map((n) => reports.filter((x) => x.age === n).length)}
                      color={colors[0]}
                      id={5}
                    />
                    <section className="axis">
                      {period
                        .filter((_, i) => i % Math.ceil(days / 6) === 0 || i === days - 1)
                        .map((n) => (
                          <span key={n}>{date(n)}</span>
                        ))}
                    </section>
                  </div>
                </div>
                <div className="panel">
                  <div className="panelhead">
                    <strong>Reports by category</strong>
                  </div>
                  <div className="breakdown">
                    <div className="ring" style={{ background: `conic-gradient(${gradient})` }}>
                      <div>
                        <strong>{recent.length}</strong>Total reports
                      </div>
                    </div>
                    <div className="legend">
                      {categories.map((c, i) => (
                        <div key={c}>
                          <span className="dot" style={{ background: colors[i] }} />
                          {c}
                          <b>{Math.round((counts[i] * 100) / recent.length)}%</b>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
              {table}
            </>
          ) : page === 1 ? (
            <>
              <div className="actions">
                <input
                  type="search"
                  placeholder="Search reports"
                  value={filters.search || ""}
                  onChange={(e) => change("search", e.target.value)}
                />
                {Object.entries({
                  category: categories,
                  building: Array.from(new Set(reports.map((x) => x.building))),
                  priority: priorities,
                  status: statuses,
                }).map(([key, list]) => (
                  <select
                    key={key}
                    aria-label={key}
                    value={filters[key] || ""}
                    onChange={(e) => change(key, e.target.value)}
                  >
                    <option value="">{key[0].toUpperCase() + key.slice(1)}</option>
                    {list.map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                ))}
                <input
                  aria-label="Date"
                  type="date"
                  value={filters.date || ""}
                  onChange={(e) => change("date", e.target.value)}
                />
                <button className="link" onClick={() => open(1)}>
                  Reset
                </button>
              </div>
              {table}
            </>
          ) : (
            <>
              {writing && (
                <form
                  className="panel detail"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const d = new FormData(e.currentTarget);
                    feedback(true);
                    publish([
                      [
                        String(d.get("title")),
                        String(d.get("audience")),
                        date(0),
                        String(d.get("message")),
                      ],
                      ...announcements,
                    ]);
                    write(false);
                  }}
                >
                  <input name="title" placeholder="Title" required />
                  <select name="audience">
                    <option>Everyone</option>
                    <option>All students</option>
                    <option>Staff</option>
                  </select>
                  <textarea required name="message" placeholder="Announcement" />
                  <button className="blueBtn">Publish</button>
                </form>
              )}
              <div className="panel scroll">
                <table>
                  <thead>
                    <tr>
                      {directory[0].map((x) => (
                        <th key={x}>{x}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {directory.slice(1).map((row, i) => (
                      <tr key={i}>
                        {row.map((x, j) => (
                          <td key={j} data-label={directory[0][j]}>
                            {page === 2 && j === 2 && canManage && row[1] !== user?.email ? (
                              <select
                                aria-label={"Role for " + row[1]}
                                value={x}
                                onChange={(e) => assign(row[1], e.target.value)}
                              >
                                {["Student", "Teacher", "Staff", "Admin"].map((role) => (
                                  <option key={role}>{role}</option>
                                ))}
                              </select>
                            ) : (
                              x
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
