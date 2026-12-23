import { createContext, useContext, useState, type ReactNode } from "react";
import type { Report } from "./Admin";
function useData(initial: Report[]) {
  const [accounts, setAccounts] = useState(
    ["Student", "Teacher", "Staff", "Admin"].map((role, i) => ({
      role,
      name: ["Alex Morgan", "Marcus Reed", "Emily Carter", "Jordan Davis"][i],
      email: role.toLowerCase() + "@demo.test",
      password: "demo123",
      department: ["CSE", "EEE", "BA", "CSE"][i],
      demo: true,
    })),
  );
  const [email, login] = useState("");
  const user = accounts.find((x) => x.email === email);
  const canManage = user?.role === "Admin";
  const access = canManage || user?.role === "Staff";
  function assign(target: string, role: string) {
    if (canManage && target !== email)
      setAccounts(accounts.map((x) => (x.email === target ? { ...x, role } : x)));
  }
  const [reports, save] = useState(initial);
  const date = (_: number) =>
    new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const [announcements, publish] = useState([
    [
      "Library hours extended",
      "All students",
      date(0),
      "The library stays open until midnight during finals.",
    ],
    ["North gate maintenance", "Everyone", date(1), "Please use the east entrance this weekend."],
    [
      "Campus Wi-Fi upgrade",
      "Everyone",
      date(3),
      "Expect brief interruptions on Sunday from 6 to 8 AM.",
    ],
  ]);
  return {
    accounts,
    setAccounts,
    user,
    login,
    canManage,
    access,
    assign,
    reports,
    save,
    announcements,
    publish,
  };
}
const Campus = createContext<ReturnType<typeof useData> | null>(null);
export function useCampus() {
  return useContext(Campus)!;
}
export default function Provider({
  initial,
  children,
}: {
  initial: Report[];
  children: ReactNode;
}) {
  const value = useData(initial);
  return <Campus.Provider value={value}>{children}</Campus.Provider>;
}
