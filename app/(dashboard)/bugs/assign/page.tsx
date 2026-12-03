
"use client";

import { MoveLeft } from "lucide-react";
import { useMemo, useState } from "react";

type Developer = {
  id: string;
  name: string;
  role: string;
  initials: string;
  activeBugs: number;
  capacity: number;
  skills: string[];
  color: string;
};

const developers: Developer[] = [
  {
    id: "priya",
    name: "Priya Sharma",
    role: "Senior Frontend Developer",
    initials: "PS",
    activeBugs: 4,
    capacity: 8,
    skills: ["React", "JavaScript", "UI"],
    color: "bg-purple-100 text-purple-700",
  },
  {
    id: "rahul",
    name: "Rahul Verma",
    role: "Backend Developer",
    initials: "RV",
    activeBugs: 6,
    capacity: 8,
    skills: ["Node.js", "MongoDB", "API"],
    color: "bg-blue-100 text-blue-700",
  },
  {
    id: "amit",
    name: "Amit Kumar",
    role: "Full Stack Developer",
    initials: "AK",
    activeBugs: 3,
    capacity: 8,
    skills: ["React", "Node.js", "MongoDB"],
    color: "bg-green-100 text-green-700",
  },
  {
    id: "neha",
    name: "Neha Singh",
    role: "Frontend Developer",
    initials: "NS",
    activeBugs: 7,
    capacity: 8,
    skills: ["React", "CSS", "UI"],
    color: "bg-orange-100 text-orange-700",
  },
];

const strategies = [
  "Manual",
  "Skill-based",
  "Workload-based",
  "Round-robin",
];

export default function AssignBugPage() {

  const [strategy, setStrategy] = useState("Manual");
  const [team, setTeam] = useState("Frontend Team");
  const [developer, setDeveloper] = useState("priya");
  const [priority, setPriority] = useState("Critical");
  const [reason, setReason] = useState(
    "Best match for payment API expertise"
  );
  const [search, setSearch] = useState("");
  const [assigned, setAssigned] = useState(false);

  const selectedDeveloper = developers.find(
    (dev) => dev.id === developer
  );

  const filteredDevelopers = useMemo(
    () =>
      developers.filter((dev) =>
        `${dev.name} ${dev.role} ${dev.skills.join(" ")}`
          .toLowerCase()
          .includes(search.toLowerCase())
      ),
    [search]
  );

  const handleAssign = () => {
    if (!developer) {
      alert("Please select a developer");
      return;
    }

    // Connect your Next.js API route here.
    console.log({
      bugId: "BUG-1042",
      strategy,
      team,
      developer,
      priority,
      reason,
    });

    setAssigned(true);
  };

  const handleReset = () => {
    setStrategy("Manual");
    setTeam("Frontend Team");
    setDeveloper("priya");
    setPriority("Critical");
    setReason("");
    setSearch("");
    setAssigned(false);
  };

  return (
    <main className="  text-gray-400 gap-(--space-8)">
      {/* Header */}
      <header className="border-b border-slate-200  py-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm text-slate-500">
              Bug Management / Bugs / Assignment
            </p>
            <h1 className="mt-1 text-2xl font-bold">
              Assign Bug
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Assign bugs to the right developers and teams.
            </p>
          </div>

          <button
            onClick={() => window.history.back()}
            className="dashboard-secondary-btn border border-zinc-800"
          >
            <MoveLeft size={18}/>
            Back to Bugs
          </button>
        </div>
      </header>

      {/** CARDS */}
                <section className='dashboard-kpi-card-container'>
                  {
                    teamStats.map((stat) => {
                      
                      const StatIcon = stat.icon;
      
                      return(
                      <Card  key={stat.id} className='kpi-card'>
                        <CardTitle className="flex w-full justify-between items-center">
                          <h2 className="text-lg">{stat.title}</h2>
                          <StatIcon color="white" size={16}/>
                          
                        </CardTitle>
                        <CardContent className="text-4xl  w-full items-start p-0">
                          {stat.value}
                        </CardContent>
                        <CardDescription>
                          {stat.description}
                        </CardDescription>
      
                      </Card>)}
                      
                    )
                  }
                </section>

      <div className="mx-auto max-w-7xl space-y-6 py-7">
        {/* Statistics */}
       <section className="grid gap-4 sm:grid-cols-3">
          <StatCard
            label="Unassigned Bugs"
            value="18"
            note="Waiting for assignment"
            color="text-orange-600"
          />
          <StatCard
            label="Assigned Today"
            value="12"
            note="Across all teams"
            color="text-blue-600"
          />
          <StatCard
            label="Overdue Bugs"
            value="5"
            note="Need attention"
            color="text-red-600"
          /> 
        </section>

        {/* Bug information */}
        <section className="rounded-xl border border-slate-200 bg-white p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-slate-500">
                Selected Bug
              </p>
              <h2 className="mt-1 text-lg font-bold">
                BUG-1042 — Payment gateway not responding
              </h2>
            </div>
            <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
              Critical Priority
            </span>
          </div>

          <p className="max-w-3xl text-sm leading-6 text-slate-600">
            Users are unable to complete payments because the payment
            gateway API is returning a server error. This issue affects
            the checkout process.
          </p>

          <div className="mt-5 grid gap-5 border-t border-slate-100 pt-5 sm:grid-cols-4">
            <Info label="Bug ID" value="BUG-1042" />
            <Info label="Status" value="Open" />
            <Info label="Reported By" value="Ankit Sharma" />
            <Info label="Component" value="Payment Gateway" />
          </div>
        </section>

        {/* Main assignment area */}
        <div className="grid items-start gap-6 lg:grid-cols-3">
          <section className="space-y-6 lg:col-span-2">
            {/* Assignment strategy */}
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-bold">
                Assignment Strategy
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Choose how the developer should be selected.
              </p>

              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {strategies.map((item) => (
                  <button
                    key={item}
                    onClick={() => setStrategy(item)}
                    className={`rounded-lg border p-4 text-left transition ${
                      strategy === item
                        ? "border-blue-600 bg-blue-50 ring-1 ring-blue-600"
                        : "border-slate-200 hover:border-slate-400"
                    }`}
                  >
                    <p className="font-semibold">{item}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {item === "Manual" &&
                        "Choose a developer yourself"}
                      {item === "Skill-based" &&
                        "Match developer skills to the bug"}
                      {item === "Workload-based" &&
                        "Prefer developers with fewer active bugs"}
                      {item === "Round-robin" &&
                        "Rotate assignments between developers"}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Team selection */}
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-bold">Select Team</h2>
              <select
                value={team}
                onChange={(e) => setTeam(e.target.value)}
                className="mt-4 w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
              >
                <option>Frontend Team</option>
                <option>Backend Team</option>
                <option>QA Team</option>
                <option>Full Stack Team</option>
              </select>
            </div>

            {/* Developer selection */}
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-bold">
                    Select Developer
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Choose a team member to assign this bug.
                  </p>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium">
                  {filteredDevelopers.length} Developers
                </span>
              </div>

              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search developer or skill..."
                className="mt-5 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
              />

              <div className="mt-4 space-y-3">
                {filteredDevelopers.map((dev) => {
                  const isSelected = developer === dev.id;
                  const workload = Math.round(
                    (dev.activeBugs / dev.capacity) * 100
                  );

                  return (
                    <button
                      key={dev.id}
                      onClick={() => setDeveloper(dev.id)}
                      className={`w-full rounded-xl border p-4 text-left transition ${
                        isSelected
                          ? "border-blue-600 bg-blue-50"
                          : "border-slate-200 hover:border-slate-400"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <div
                            className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold ${dev.color}`}
                          >
                            {dev.initials}
                          </div>

                          <div>
                            <p className="font-semibold">{dev.name}</p>
                            <p className="text-xs text-slate-500">
                              {dev.role}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            workload >= 85
                              ? "bg-red-100 text-red-700"
                              : workload >= 60
                              ? "bg-yellow-100 text-yellow-700"
                              : "bg-green-100 text-green-700"
                          }`}
                        >
                          {dev.activeBugs}/{dev.capacity} Bugs
                        </span>
                      </div>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {dev.skills.map((skill) => (
                          <span
                            key={skill}
                            className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      <div className="mt-4">
                        <div className="mb-1 flex justify-between text-xs text-slate-500">
                          <span>Current workload</span>
                          <span>{workload}%</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-slate-100">
                          <div
                            className={`h-full rounded-full ${
                              workload >= 85
                                ? "bg-red-500"
                                : workload >= 60
                                ? "bg-yellow-500"
                                : "bg-green-500"
                            }`}
                            style={{ width: `${workload}%` }}
                          />
                        </div>
                      </div>

                      {isSelected && (
                        <p className="mt-3 text-xs font-semibold text-blue-700">
                          ✓ Selected Developer
                        </p>
                      )}
                    </button>
                  );
                })}

                {filteredDevelopers.length === 0 && (
                  <p className="py-6 text-center text-sm text-slate-500">
                    No developers found.
                  </p>
                )}
              </div>
            </div>

            {/* Priority and reason */}
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-bold">
                Assignment Details
              </h2>

              <label className="mt-5 block text-sm font-medium">
                Priority
              </label>

              <div className="mt-3 grid grid-cols-4 gap-2">
                {["Low", "Medium", "High", "Critical"].map((item) => (
                  <button
                    key={item}
                    onClick={() => setPriority(item)}
                    className={`rounded-lg border px-2 py-3 text-xs font-semibold sm:text-sm ${
                      priority === item
                        ? "border-blue-600 bg-blue-50 text-blue-700"
                        : "border-slate-200 text-slate-600"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

              <label className="mt-6 block text-sm font-medium">
                Assignment Reason
              </label>
              <textarea
                rows={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Why is this developer being assigned?"
                className="mt-2 w-full rounded-lg border border-slate-300 p-3 text-sm outline-none focus:border-blue-500"
              />
            </div>
          </section>

          {/* Assignment summary */}
          <aside className="space-y-5 lg:sticky lg:top-6">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <h2 className="text-lg font-bold">
                Assignment Summary
              </h2>

              <div className="mt-5 space-y-4 text-sm">
                <SummaryRow label="Bug ID" value="BUG-1042" />
                <SummaryRow label="Strategy" value={strategy} />
                <SummaryRow label="Team" value={team} />
                <SummaryRow
                  label="Developer"
                  value={selectedDeveloper?.name ?? "Not selected"}
                />
                <SummaryRow label="Priority" value={priority} />
              </div>

              <div className="mt-5 rounded-lg bg-slate-50 p-4">
                <p className="text-xs font-semibold text-slate-500">
                  ASSIGNEE WORKLOAD
                </p>
                {selectedDeveloper && (
                  <>
                    <p className="mt-2 font-semibold">
                      {selectedDeveloper.activeBugs} active bugs
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      Capacity: {selectedDeveloper.capacity} bugs
                    </p>
                  </>
                )}
              </div>

              {assigned && (
                <div className="mt-5 rounded-lg bg-green-50 p-3 text-sm text-green-700">
                  ✓ Assignment submitted successfully in this demo.
                </div>
              )}

              <button
                onClick={handleAssign}
                disabled={assigned || !developer}
                className="mt-6 w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {assigned ? "Assignment Submitted" : "Assign Bug →"}
              </button>

              <button
                onClick={handleReset}
                className="mt-3 w-full rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold hover:bg-slate-50"
              >
                Reset
              </button>
            </div>

            <div className="rounded-xl border border-blue-100 bg-blue-50 p-5">
              <h3 className="font-semibold text-blue-900">
                Assignment Tip
              </h3>
              <p className="mt-2 text-sm leading-6 text-blue-800">
                Consider developer expertise, current workload,
                and bug priority before assigning a task.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

function StatCard({
  label,
  value,
  note,
  color,
}: {
  label: string;
  value: string;
  note: string;
  color: string;
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5">
      <p className="text-sm text-slate-500">{label}</p>
      <p className={`mt-2 text-3xl font-bold ${color}`}>{value}</p>
      <p className="mt-1 text-xs text-slate-500">{note}</p>
    </div>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-semibold">{value}</p>
    </div>
  );
}

function SummaryRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start justify-between gap-3">
      <span className="text-slate-500">{label}</span>
      <span className="text-right font-semibold">{value}</span>
    </div>
  );
}
