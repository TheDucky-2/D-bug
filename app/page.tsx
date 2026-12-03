"use client";

import Image from "next/image";
import Navbar from "@/components/Navbar/Navbar";
import Link from "next/link"
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ChevronRight,
  Shield,
  ShieldCheck,
  Users,
  Bug,
  Zap,
  Layers,
  GitBranch,
  Lock,
  Command,
  Search,
  Plus,
  CircleDot,
  CircleCheck,
  Clock3,
  MoreHorizontal,
  Menu,
  X,
  Sparkles,
  Activity,
  Workflow,
  Eye,
  Settings2,
  Fingerprint,
  Globe,
  CheckCircle2,
  AlertCircle,
  PanelLeft,
  MessageSquare,
  ChartNoAxesCombined,
} from "lucide-react";
import Footer from "@/components/Footer/Footer";

const teal = "#2DD4BF";
const crimson = "#F05270";

const features = [
  {
    icon: Bug,
    title: "Issue tracking",
    description:
      "Track every bug, feature request, and task from discovery to resolution. Keep your entire engineering workflow organized.",
    color: "text-[#2DD4BF]",
    bg: "bg-[#2DD4BF]/10",
    tag: "01 / TRACK",
  },
  {
    icon: Users,
    title: "Team collaboration",
    description:
      "Bring developers, designers, and project managers together. Discuss issues, share updates, and stay aligned.",
    color: "text-[#60A5FA]",
    bg: "bg-[#60A5FA]/10",
    tag: "02 / COLLABORATE",
  },
  {
    icon: ShieldCheck,
    title: "Granular RBAC",
    description:
      "Control exactly who can view, create, edit, assign, and manage resources with role-based access control.",
    color: "text-[#F05270]",
    bg: "bg-[#F05270]/10",
    tag: "03 / SECURE",
  },
  {
    icon: Layers,
    title: "Project management",
    description:
      "Organize workspaces, teams, projects, milestones, and cycles without losing sight of the bigger picture.",
    color: "text-[#A78BFA]",
    bg: "bg-[#A78BFA]/10",
    tag: "04 / ORGANIZE",
  },
  {
    icon: Workflow,
    title: "Custom workflows",
    description:
      "Build workflows that fit how your team actually works. Customize statuses, priorities, and issue lifecycles.",
    color: "text-[#FBBF24]",
    bg: "bg-[#FBBF24]/10",
    tag: "05 / AUTOMATE",
  },
  {
    icon: Activity,
    title: "Real-time visibility",
    description:
      "See what's happening across your projects with activity feeds, issue updates, and clear progress tracking.",
    color: "text-[#2DD4BF]",
    bg: "bg-[#2DD4BF]/10",
    tag: "06 / MONITOR",
  },
];

const roles = [
  {
    name: "Owner",
    desc: "Complete workspace control",
    permissions: ["Manage workspace", "Manage members", "Manage billing", "Manage permissions"],
    color: "#2DD4BF",
    symbol: "O",
  },
  {
    name: "Admin",
    desc: "Manage teams and projects",
    permissions: ["Manage projects", "Invite members", "Manage issues", "Configure workflows"],
    color: "#A78BFA",
    symbol: "A",
  },
  {
    name: "Developer",
    desc: "Build and resolve issues",
    permissions: ["View assigned projects", "Create issues", "Update issues", "Comment"],
    color: "#60A5FA",
    symbol: "D",
  },
  {
    name: "Viewer",
    desc: "Read-only access",
    permissions: ["View projects", "View issues", "View activity"],
    color: "#FBBF24",
    symbol: "V",
  },
];

const issues = [
  {
    id: "DB-142",
    title: "Authentication token expires unexpectedly",
    priority: "Urgent",
    status: "In Progress",
    color: "#F05270",
    initials: "AK",
    avatar: "bg-purple-500/20 text-purple-300",
  },
  {
    id: "DB-141",
    title: "Dashboard fails to load on mobile",
    priority: "High",
    status: "Todo",
    color: "#FB923C",
    initials: "JD",
    avatar: "bg-blue-500/20 text-blue-300",
  },
  {
    id: "DB-140",
    title: "Improve API response caching",
    priority: "Medium",
    status: "In Review",
    color: "#FBBF24",
    initials: "SM",
    avatar: "bg-pink-500/20 text-pink-300",
  },
  {
    id: "DB-139",
    title: "Fix incorrect project permissions",
    priority: "High",
    status: "In Progress",
    color: "#FB923C",
    initials: "RK",
    avatar: "bg-teal-500/20 text-teal-300",
  },
  {
    id: "DB-138",
    title: "Update user profile settings",
    priority: "Low",
    status: "Done",
    color: "#2DD4BF",
    initials: "AK",
    avatar: "bg-purple-500/20 text-purple-300",
  },
];

function Logo({ small = false }: { small?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2DD4BF] text-[#09090B]">
        <Bug size={21} strokeWidth={2.6} />
      </div>
      <span className={`${small ? "text-xl" : "text-[22px]"} font-bold tracking-tight text-zinc-100`}>
        dbug<span className="text-[#2DD4BF]">.</span>
      </span>
    </div>
  );
}

function DashboardPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[1100px]">
      <div className="absolute -inset-10 rounded-full bg-[#2DD4BF]/[0.07] blur-[100px]" />

      <div className="relative overflow-hidden rounded-2xl border border-zinc-700/70 bg-[#111114] shadow-[0_30px_100px_rgba(0,0,0,0.55)]">
        <div className="flex h-11 items-center justify-between border-b border-zinc-800 bg-[#18181B] px-4">
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-[#F05270]" />
            <div className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <div className="h-2.5 w-2.5 rounded-full bg-[#2DD4BF]" />
          </div>
          <div className="hidden items-center gap-2 rounded-md border border-zinc-700 bg-zinc-800/70 px-5 py-1 text-[10px] text-zinc-500 sm:flex">
            <Lock size={10} /> app.dbug.dev / workspace
          </div>
          <div className="flex -space-x-2">
            {["AK", "JD", "SM"].map((a, i) => (
              <div key={a} className={`flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#18181B] text-[8px] font-bold ${["bg-purple-500", "bg-blue-500", "bg-pink-500"][i]}`}>
                {a}
              </div>
            ))}
          </div>
        </div>

        <div className="grid min-h-[410px] grid-cols-1 md:grid-cols-[190px_1fr]">
          <aside className="hidden border-r border-zinc-800 p-4 md:block">
            <div className="mb-7 flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#2DD4BF]/15 text-[#2DD4BF]">
                <Command size={15} />
              </div>
              <span className="text-xs font-semibold text-zinc-200">Acme Studio</span>
              <ChevronDown size={12} className="ml-auto text-zinc-500" />
            </div>

            <div className="mb-3 text-[9px] font-semibold uppercase tracking-widest text-zinc-600">
              Workspace
            </div>
            {[
              [PanelLeft, "Overview"],
              [CircleDot, "My issues"],
              [Layers, "Projects"],
              [Users, "Teams"],
            ].map(([Icon, name]: any, i) => (
              <div key={name} className={`mb-1 flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[11px] ${i === 1 ? "bg-[#2DD4BF]/10 text-[#2DD4BF]" : "text-zinc-500"}`}>
                <Icon size={14} /> {name}
              </div>
            ))}

            <div className="mb-3 mt-7 text-[9px] font-semibold uppercase tracking-widest text-zinc-600">
              Your projects
            </div>
            {["Website redesign", "Backend API", "Mobile app"].map((p, i) => (
              <div key={p} className="mb-3 flex items-center gap-2.5 px-2 text-[10px] text-zinc-500">
                <span className={`h-2 w-2 rounded-sm ${["bg-[#2DD4BF]", "bg-purple-400", "bg-orange-400"][i]}`} />
                {p}
              </div>
            ))}

            <div className="mt-9 rounded-lg border border-zinc-800 bg-zinc-900 p-3">
              <div className="mb-2 flex items-center gap-2 text-[10px] font-medium text-zinc-300">
                <Shield size={12} className="text-[#2DD4BF]" />
                Workspace secured
              </div>
              <p className="text-[9px] leading-relaxed text-zinc-600">
                Role-based permissions are enabled.
              </p>
            </div>
          </aside>

          <main className="min-w-0 p-4 sm:p-6">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <div className="mb-1 text-[10px] text-zinc-600">
                  Workspace / Projects / Overview
                </div>
                <h3 className="text-lg font-semibold tracking-tight text-zinc-100">
                  Engineering overview
                </h3>
                <p className="mt-1 text-[10px] text-zinc-500">
                  Here's what's happening with your team.
                </p>
              </div>
              <button className="flex items-center gap-1.5 rounded-lg bg-[#2DD4BF] px-3 py-2 text-[10px] font-semibold text-[#042F2E]">
                <Plus size={12} /> New issue
              </button>
            </div>

            <div className="mb-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["Total issues", "248", "+12%", CircleDot, "#2DD4BF"],
                ["In progress", "36", "+4.2%", Clock3, "#60A5FA"],
                ["Resolved", "182", "+18%", CircleCheck, "#4ADE80"],
                ["Critical", "08", "-2.1%", AlertCircle, "#F05270"],
              ].map(([label, value, change, Icon, color]: any) => (
                <div key={label} className="rounded-xl border border-zinc-800 bg-[#18181B] p-3">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-[9px] text-zinc-500">{label}</span>
                    <Icon size={13} style={{ color }} />
                  </div>
                  <div className="text-xl font-semibold text-zinc-100">{value}</div>
                  <div className="mt-1 text-[9px]" style={{ color }}>
                    {change} <span className="text-zinc-600">vs last week</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="overflow-hidden rounded-xl border border-zinc-800 bg-[#18181B]">
              <div className="flex items-center justify-between border-b border-zinc-800 px-3 py-3">
                <span className="text-[11px] font-semibold text-zinc-200">Recent issues</span>
                <button className="text-[9px] text-zinc-500">View all <ArrowUpRight className="inline" size={10} /></button>
              </div>

              {issues.map((issue) => (
                <div key={issue.id} className="flex min-w-0 items-center gap-2 border-b border-zinc-800/70 px-3 py-3 last:border-0 sm:gap-3">
                  <CircleDot size={13} style={{ color: issue.color }} className="shrink-0" />
                  <span className="hidden shrink-0 text-[9px] text-zinc-600 sm:block">{issue.id}</span>
                  <span className="min-w-0 flex-1 truncate text-[10px] text-zinc-300">{issue.title}</span>
                  <span className="hidden text-[9px] text-zinc-500 sm:block">{issue.status}</span>
                  <div className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[8px] font-semibold ${issue.avatar}`}>
                    {issue.initials}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-[9px] text-zinc-600">
              <span className="flex items-center gap-1.5"><span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2DD4BF]" /> All systems operational</span>
              <span>Last updated just now</span>
            </div>
          </main>
        </div>
      </div>

      <div className="absolute -bottom-7 -right-2 hidden rounded-xl border border-zinc-700 bg-[#18181B] p-3 shadow-xl sm:block sm:right-[-22px]">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2DD4BF]/10 text-[#2DD4BF]">
            <ShieldCheck size={17} />
          </div>
          <div>
            <div className="text-[10px] font-semibold text-zinc-200">Access protected</div>
            <div className="text-[9px] text-zinc-500">RBAC enabled</div>
          </div>
          <CheckCircle2 size={14} className="ml-2 text-[#2DD4BF]" />
        </div>
      </div>
    </div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
}) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#2DD4BF]/20 bg-[#2DD4BF]/5 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#2DD4BF]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#2DD4BF]" />
        {eyebrow}
      </div>
      <h2 className="text-3xl font-semibold leading-tight tracking-tight text-zinc-100 sm:text-4xl md:text-5xl">
        {title}
      </h2>
      <p className="mt-5 text-sm leading-7 text-zinc-500 sm:text-base">
        {description}
      </p>
    </div>
  );
}

export default function Home() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [selectedRole, setSelectedRole] = useState(0);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const [thisYear, setThisYear] = useState<string>("2026")

  const faqs = [
    {
      q: "What is dbug?",
      a: "dbug is a team collaboration and issue management platform that helps engineering teams organize projects, track bugs, manage workflows, and collaborate in one place.",
    },
    {
      q: "How does role-based access control work?",
      a: "Workspace owners and administrators can assign roles and manage permissions. Different roles receive different levels of access to projects, issues, teams, and workspace settings.",
    },
    {
      q: "Can I manage multiple projects and teams?",
      a: "Yes. dbug is designed around workspaces, teams, and projects so you can organize multiple engineering initiatives without mixing their workflows.",
    },
    {
      q: "Is dbug suitable for growing teams?",
      a: "Absolutely. Its organizational structure, customizable workflows, and permission controls are designed to support teams as they grow.",
    },
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-[#09090B] text-zinc-100 selection:bg-[#2DD4BF]/30 selection:text-white">
      {/* NAVBAR */}
      <header className="fixed inset-x-0 top-0 z-50 border-b border-zinc-800/70 bg-[#09090B]/85 backdrop-blur-xl">
       <Navbar/>

        {mobileMenu && (
          <div className="border-t border-zinc-800 bg-[#09090B] px-5 py-5 md:hidden">
            {[
              ["Features", "#features"],
              ["Solutions", "#solutions"],
              ["Security", "#security"],
              ["FAQ", "#faq"],
              ["Get started", "#get-started"],
            ].map(([name, href]) => (
              <a key={name} href={href} onClick={() => setMobileMenu(false)} className="block border-b border-zinc-800 py-3 text-sm text-zinc-300">
                {name}
              </a>
            ))}
          </div>
        )}
      </header>

      <main>
        {/* HERO */}
        <section className="relative px-5 pb-28 pt-36 sm:px-8 sm:pt-44">
          <div className="pointer-events-none absolute left-1/2 top-10 h-[550px] w-[850px] -translate-x-1/2 rounded-full bg-[#2DD4BF]/[0.055] blur-[130px]" />
          <div className="pointer-events-none absolute right-[-10%] top-52 h-72 w-72 rounded-full bg-[#F05270]/[0.045] blur-[110px]" />

          <div className="relative mx-auto max-w-5xl text-center">
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-3 py-1.5">
              <Sparkles size={12} className="text-[#2DD4BF]" />
              <span className="text-[10px] font-medium text-zinc-300 sm:text-xs">
                A better way to build together
              </span>
              <span className="text-zinc-600">·</span>
              <span className="text-[10px] text-[#2DD4BF] sm:text-xs">Meet dbug</span>
              <ArrowUpRight size={11} className="text-zinc-500" />
            </div>

            <h1 className="text-5xl font-semibold leading-[1.08] tracking-[-0.055em] text-white sm:text-7xl md:text-[82px]">
              Great software
              <br />
              starts with{" "}
              <span className="relative inline-block text-[#2DD4BF]">
                fewer <span className="text-red-800">bugs</span><span className="text-zinc-100"></span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 280 12" fill="none">
                  <path d="M3 8C70 2 190 2 276 7" stroke="#2DD4BF" strokeWidth="2" strokeLinecap="round" opacity=".65" />
                </svg>
              </span>
            </h1>

            <p className="mx-auto mt-8 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base sm:leading-8">
              Meet the workspace where teams track issues, manage projects,
              collaborate effortlessly, and stay in control of every permission.
              Everything engineering needs, in one place.
            </p>

            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link 
              href="/auth/register" 
              className="primary-btn">
                Let&apos;s d-bug
                <ArrowRight size={16} className="transition group-hover:translate-x-1" />
              </Link>
              <a href="#features" className="secondary-btn">
                Explore features <ChevronRight size={15} />
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[10px] text-zinc-500 sm:text-xs">
              <span className="flex items-center gap-1.5"><Check size={13} className="text-[#2DD4BF]" /> Team collaboration</span>
              <span className="flex items-center gap-1.5"><Check size={13} className="text-[#2DD4BF]" /> Granular RBAC</span>
              <span className="flex items-center gap-1.5"><Check size={13} className="text-[#2DD4BF]" /> Organized workflows</span>
            </div>
          </div>

          <div className="relative mx-auto mt-20 max-w-6xl px-0 sm:px-3">
            <DashboardPreview />
          </div>
        </section>

        {/* VALUE STRIP */}
        <section className="border-y border-zinc-800/70 bg-[#0D0D10] px-5 py-9">
          <div className="mx-auto grid max-w-5xl grid-cols-2 gap-7 sm:grid-cols-4 sm:gap-4">
            {[
              [Bug, "Issue management", "Every bug in one place"],
              [Users, "Team collaboration", "Everyone in sync"],
              [ShieldCheck, "Access control", "Permissions that scale"],
              [Workflow, "Custom workflows", "Work your way"],
            ].map(([Icon, title, desc]: any) => (
              <div key={title} className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900 text-[#2DD4BF]">
                  <Icon size={17} />
                </div>
                <div>
                  <div className="text-xs font-semibold text-zinc-200">{title}</div>
                  <div className="mt-1 text-[10px] text-zinc-600">{desc}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURES */}
        <section id="features" className="scroll-mt-24 px-5 py-28 sm:px-8 sm:py-36">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Everything connected"
              title={<>Not just a bug tracker. <span className="text-[#2DD4BF]">Your team's command center.</span></>}
              description="From the first reported issue to the final deployment, dbug brings every part of your engineering workflow together."
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature, i) => {
                const Icon = feature.icon;
                return (
                  <div key={feature.title} className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-[#111114] p-7 transition duration-300 hover:-translate-y-1 hover:border-zinc-700">
                    <div className="mb-9 flex items-center justify-between">
                      <div className={`flex h-9 w-9 items-center justify-center rounded-sm ${feature.bg} ${feature.color}`}>
                        <Icon size={21} />
                      </div>
                      <span className="text-[9px] font-semibold tracking-widest text-zinc-500">{feature.tag}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-zinc-100">{feature.title}</h3>
                    <p className="mt-3 text-[13px] leading-7 text-zinc-500">{feature.description}</p>
                    <div className="mt-7 flex items-center gap-1 text-xs font-medium text-zinc-400 transition group-hover:text-[#2DD4BF]">
                      Learn more <ArrowUpRight size={15} />
                    </div>
                    <div className="absolute -bottom-12 -right-12 h-32 w-32 rounded-full bg-[#2DD4BF]/[0.025] blur-3xl transition group-hover:bg-[#2DD4BF]/10" />
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ISSUE MANAGEMENT */}
        <section id="solutions" className="border-y border-zinc-800/70 bg-[#0D0D10] px-5 py-28 sm:px-8">
          <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2DD4BF]">
                <Bug size={13} /> Issue management
              </div>
              <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
                Bring order to
                <br />
                <span className="text-zinc-500">the chaos of bugs.</span>
              </h2>
              <p className="mt-6 max-w-lg text-sm leading-8 text-zinc-500">
                Stop losing track of reported issues across chats, documents,
                and spreadsheets. dbug gives every issue a home, an owner,
                and a clear path to resolution.
              </p>

              <div className="mt-9 space-y-5">
                {[
                  ["Prioritize what matters", "Keep critical issues visible and actionable."],
                  ["Know who's responsible", "Assign owners and keep accountability clear."],
                  ["Track every update", "Maintain context with comments and activity history."],
                ].map(([title, desc]) => (
                  <div key={title} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2DD4BF]/10 text-[#2DD4BF]">
                      <Check size={13} />
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-zinc-200">{title}</h4>
                      <p className="mt-1 text-xs text-zinc-500">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-[#111114] shadow-2xl">
              <div className="flex items-center justify-between border-b border-zinc-800 p-4">
                <div>
                  <div className="text-sm font-semibold text-zinc-200">All issues</div>
                  <div className="mt-1 text-[10px] text-zinc-600">Backend API / 24 issues</div>
                </div>
                <button className="rounded-lg border border-zinc-700 p-2 text-zinc-400"><Settings2 size={15} /></button>
              </div>
              <div className="grid grid-cols-3 border-b border-zinc-800 text-center">
                {[
                  ["Open", "12", "#60A5FA"],
                  ["In progress", "08", "#2DD4BF"],
                  ["Done", "04", "#4ADE80"],
                ].map(([n, v, c]) => (
                  <div key={n} className="border-r border-zinc-800 py-4 last:border-0">
                    <div className="text-xl font-semibold" style={{ color: c }}>{v}</div>
                    <div className="mt-1 text-[10px] text-zinc-500">{n}</div>
                  </div>
                ))}
              </div>
              <div className="space-y-1 p-3">
                {issues.map((issue) => (
                  <div key={issue.id} className="flex items-center gap-3 rounded-lg px-3 py-3 transition hover:bg-zinc-900">
                    <CircleDot size={14} style={{ color: issue.color }} />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-xs font-medium text-zinc-300">{issue.title}</div>
                      <div className="mt-1 text-[10px] text-zinc-600">{issue.id} · {issue.priority}</div>
                    </div>
                    <span className={`hidden rounded-md px-2 py-1 text-[9px] sm:block ${issue.status === "Done" ? "bg-[#2DD4BF]/10 text-[#2DD4BF]" : issue.status === "In Progress" ? "bg-blue-500/10 text-blue-400" : "bg-zinc-800 text-zinc-400"}`}>
                      {issue.status}
                    </span>
                    <MoreHorizontal size={15} className="text-zinc-600" />
                  </div>
                ))}
              </div>
              <div className="border-t border-zinc-800 px-4 py-3 text-center text-[10px] text-zinc-600">
                A unified view of your team's work.
              </div>
            </div>
          </div>
        </section>

        {/* RBAC */}
        <section id="security" className="scroll-mt-24 px-5 py-28 sm:px-8 sm:py-36">
          <div className="mx-auto max-w-6xl">
            <SectionHeading
              eyebrow="Security & permissions"
              title={<>Your workspace. <span className="text-[#F05270]">Your rules.</span></>}
              description="Not everyone needs access to everything. Define roles, manage permissions, and keep your workspace protected with granular RBAC."
            />

            <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="space-y-3">
                {roles.map((role, i) => (
                  <button
                    key={role.name}
                    onClick={() => setSelectedRole(i)}
                    className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition ${selectedRole === i ? "border-[#F05270]/50 bg-[#F05270]/[0.06]" : "border-zinc-800 bg-[#111114] hover:border-zinc-700"}`}
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-bold" style={{ color: role.color, backgroundColor: `${role.color}15` }}>
                      {role.symbol}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="text-sm font-semibold text-zinc-200">{role.name}</div>
                      <div className="mt-1 text-[11px] text-zinc-500">{role.desc}</div>
                    </div>
                    <ChevronRight size={16} className={selectedRole === i ? "text-[#F05270]" : "text-zinc-600"} />
                  </button>
                ))}
              </div>

              <div className="rounded-2xl border border-zinc-800 bg-[#111114] p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-zinc-800 pb-5">
                  <div>
                    <div className="flex items-center gap-2 text-sm font-semibold text-zinc-200">
                      <ShieldCheck size={17} className="text-[#F05270]" />
                      Role permissions
                    </div>
                    <p className="mt-1 text-[11px] text-zinc-500">Example permission profile</p>
                  </div>
                  <span className="rounded-md border border-[#F05270]/20 bg-[#F05270]/10 px-2 py-1 text-[9px] text-[#F05270]">RBAC</span>
                </div>

                <div className="py-6">
                  <div className="mb-5 flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl text-base font-bold" style={{ color: roles[selectedRole].color, backgroundColor: `${roles[selectedRole].color}15` }}>
                      {roles[selectedRole].symbol}
                    </div>
                    <div>
                      <div className="text-lg font-semibold text-zinc-100">{roles[selectedRole].name}</div>
                      <div className="text-xs text-zinc-500">{roles[selectedRole].desc}</div>
                    </div>
                  </div>

                  <div className="mb-3 text-[10px] font-semibold uppercase tracking-widest text-zinc-600">
                    Granted permissions
                  </div>
                  <div className="space-y-3">
                    {roles[selectedRole].permissions.map((permission) => (
                      <div key={permission} className="flex items-center justify-between rounded-lg border border-zinc-800 bg-[#18181B] px-3 py-3">
                        <span className="text-xs text-zinc-300">{permission}</span>
                        <CheckCircle2 size={15} style={{ color: roles[selectedRole].color }} />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-[#F05270]/15 bg-[#F05270]/[0.045] p-4">
                  <Lock size={16} className="mt-0.5 shrink-0 text-[#F05270]" />
                  <div>
                    <div className="text-xs font-semibold text-zinc-200">Access control by design</div>
                    <p className="mt-1 text-[11px] leading-5 text-zinc-500">
                      Define access boundaries for your workspace, teams, and projects. The permissions shown are illustrative.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* COLLABORATION */}
        <section className="border-y border-zinc-800/70 bg-[#0D0D10] px-5 py-28 sm:px-8">
          <div className="mx-auto grid max-w-6xl items-center gap-16 lg:grid-cols-2">
            <div className="order-2 rounded-2xl border border-zinc-800 bg-[#111114] p-5 shadow-2xl sm:p-7 lg:order-1">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <div className="text-sm font-semibold text-zinc-200">Team activity</div>
                  <div className="mt-1 text-[10px] text-zinc-600">Recent workspace updates</div>
                </div>
                <div className="flex items-center gap-1.5 text-[10px] text-[#2DD4BF]">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#2DD4BF]" /> Live feed
                </div>
              </div>
              <div className="space-y-6">
                {[
                  { initials: "AK", name: "Alex Kim", action: "resolved an issue", issue: "DB-138 · Update user profile settings", time: "2m ago", color: "bg-purple-500/20 text-purple-300" },
                  { initials: "JD", name: "Jordan Davis", action: "commented on", issue: "DB-142 · Authentication token expires", time: "8m ago", color: "bg-blue-500/20 text-blue-300" },
                  { initials: "SM", name: "Sam Morgan", action: "created a new issue", issue: "DB-145 · Improve API response time", time: "16m ago", color: "bg-pink-500/20 text-pink-300" },
                  { initials: "RK", name: "Riya Kapoor", action: "updated project status", issue: "Backend API · In Progress", time: "24m ago", color: "bg-teal-500/20 text-teal-300" },
                ].map((item) => (
                  <div key={item.initials} className="flex gap-3">
                    <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${item.color}`}>
                      {item.initials}
                    </div>
                    <div className="min-w-0 flex-1 border-b border-zinc-800 pb-4">
                      <div className="text-xs text-zinc-300">
                        <span className="font-semibold text-zinc-100">{item.name}</span> {item.action}
                      </div>
                      <div className="mt-1.5 truncate text-[11px] text-[#2DD4BF]">{item.issue}</div>
                      <div className="mt-2 text-[9px] text-zinc-600">{item.time}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center justify-between rounded-xl border border-zinc-800 bg-zinc-900/60 p-3">
                <div className="flex items-center gap-2">
                  <MessageSquare size={15} className="text-[#2DD4BF]" />
                  <span className="text-[10px] text-zinc-400">Keep conversations connected to work.</span>
                </div>
                <ArrowUpRight size={14} className="text-zinc-500" />
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="mb-5 inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#2DD4BF]">
                <Users size={14} /> Built for teams
              </div>
              <h2 className="text-3xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
                Less chasing.
                <br />
                <span className="text-zinc-500">More building.</span>
              </h2>
              <p className="mt-6 text-sm leading-8 text-zinc-500">
                Your team's context should not live in a dozen different tools.
                Keep discussions, assignments, updates, and decisions connected
                to the actual work.
              </p>
              <div className="mt-8 space-y-4">
                {[
                  [MessageSquare, "Contextual conversations", "Discuss work where it happens."],
                  [Users, "Shared visibility", "Keep everyone aligned on progress."],
                  [GitBranch, "Connected workflows", "Move from issue to resolution together."],
                ].map(([Icon, title, desc]: any) => (
                  <div key={title} className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#2DD4BF]/10 text-[#2DD4BF]">
                      <Icon size={17} />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-zinc-200">{title}</div>
                      <div className="mt-1 text-xs text-zinc-500">{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="get-started" className="scroll-mt-24 px-5 py-32 sm:px-8">
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-[#2DD4BF]/20 bg-[#111B19] px-6 py-20 text-center sm:px-12">
            <div className="pointer-events-none absolute -left-20 -top-40 h-80 w-80 rounded-full bg-[#2DD4BF]/10 blur-[100px]" />
            <div className="pointer-events-none absolute -bottom-40 -right-20 h-80 w-80 rounded-full bg-[#F05270]/10 blur-[100px]" />

            <div className="relative">
              <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#2DD4BF]/30 bg-[#2DD4BF]/10 text-[#2DD4BF]">
                <Bug size={27} />
              </div>
              <div className="mb-5 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#2DD4BF]">
                Your next chapter starts here
              </div>
              <h2 className="text-4xl font-semibold leading-tight tracking-tight text-white sm:text-6xl">
                Build better.
                <br />
                <span className="text-[#2DD4BF]">Together.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-zinc-400">
                Bring your projects, people, and permissions together.
                Give your team a better place to get great work done.
              </p>
              <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <a href="mailto:hello@dbug.dev" className="group flex w-full items-center justify-center gap-2 rounded-lg bg-[#2DD4BF] px-7 py-3.5 text-sm font-semibold text-[#042F2E] transition hover:bg-[#5EEAD4] sm:w-auto">
                  Get started with dbug <ArrowRight size={15} className="transition group-hover:translate-x-1" />
                </a>
                <a href="#features" className="flex w-full items-center justify-center gap-2 rounded-lg border border-zinc-700 px-7 py-3.5 text-sm font-medium text-zinc-300 transition hover:border-zinc-500 sm:w-auto">
                  Explore the platform
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="scroll-mt-24 border-t border-zinc-800/70 px-5 py-28 sm:px-8">
          <div className="mx-auto max-w-3xl">
            <SectionHeading
              eyebrow="Got questions?"
              title={<>A few things worth <span className="text-[#2DD4BF]">knowing.</span></>}
              description="Everything you need to know about getting started with dbug."
            />
            <div className="space-y-3">
              {faqs.map((faq, i) => (
                <div key={faq.q} className="overflow-hidden rounded-xl border border-zinc-800 bg-[#111114]">
                  <button
                    onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                  >
                    <span className="text-sm font-medium text-zinc-200">{faq.q}</span>
                    <ChevronDown size={16} className={`shrink-0 text-zinc-500 transition-transform ${faqOpen === i ? "rotate-180 text-[#2DD4BF]" : ""}`} />
                  </button>
                  {faqOpen === i && (
                    <div className="border-t border-zinc-800 px-5 py-5 text-xs leading-7 text-zinc-500">
                      {faq.a}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer/>

    </div>
  );
}
