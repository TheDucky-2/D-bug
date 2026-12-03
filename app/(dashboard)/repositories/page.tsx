
"use client";

import { BreadCrumbLinks } from "@/components/BreadCrumbLinks/BreadCrumbLinks";
import { useState } from "react";

type Provider = "github" | "gitlab";

export const RepositoryPageBreadCrumbLinks = [
  {
  id: 1,
  title: "Organization",
  href:"/organization"
},
  {
  id: 2,
  title: "Repositories",
  href:"/repositories"
},
]

export default function IntegrationsPage() {
  const [connected, setConnected] = useState<Provider[]>([]);
  const [selectedTab, setSelectedTab] = useState<Provider>("github");

  const integrations = [
    {
      id: "github" as const,
      name: "GitHub",
      description:
        "Connect repositories from GitHub to import issues and manage bugs.",
      icon: "🐙",
      color: "bg-gray-900",
    },
    {
      id: "gitlab" as const,
      name: "GitLab",
      description:
        "Connect GitLab projects to sync issues and collaborate with your team.",
      icon: "🦊",
      color: "bg-orange-600",
    },
  ];

  function connectProvider(provider: Provider) {
    // Replace these routes with your actual OAuth integration routes.
    window.location.href = `/api/integrations/${provider}/connect`;
  }

  return (
    <main className="  text-gray-400">
      <div className="max-w-5xl space-y-8">
        {/* Page heading */}
        <div>
        <BreadCrumbLinks
        breadCrumbLinkList={RepositoryPageBreadCrumbLinks}
        />
          <h1 className="mt-3 text-3xl font-bold tracking-tight">
            Connect repositories
          </h1>

          <p className="mt-2 max-w-2xl text-gray-600">
            Connect your GitHub or GitLab repositories to bring bugs,
            issues, and development activity into your workspace.
          </p>
        </div>

        {/* Connected status */}
        <div className="rounded-xl border border-gray-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold">Connected integrations</h2>
              <p className="mt-1 text-sm text-gray-500">
                Manage your repository connections.
              </p>
            </div>

            <span className="rounded-full bg-gray-100 px-3 py-1 text-sm">
              {connected.length} connected
            </span>
          </div>

          {connected.length === 0 ? (
            <p className="mt-5 text-sm text-gray-500">
              No integrations connected yet.
            </p>
          ) : (
            <div className="mt-5 flex flex-wrap gap-2">
              {connected.map((provider) => (
                <span
                  key={provider}
                  className="rounded-lg border px-3 py-2 text-sm capitalize"
                >
                  {provider} connected
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Provider cards */}
        <section>
          <h2 className="mb-4 text-lg font-semibold">
            Available integrations
          </h2>

          <div className="grid gap-5 md:grid-cols-2">
            {integrations.map((integration) => {
              const isConnected = connected.includes(integration.id);

              return (
                <div
                  key={integration.id}
                  className="rounded-xl border border-gray-200 bg-white p-6 transition hover:border-gray-300 hover:shadow-sm"
                >
                  <div className="flex items-start justify-between">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${integration.color}`}
                    >
                      {integration.icon}
                    </div>

                    {isConnected && (
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                        Connected
                      </span>
                    )}
                  </div>

                  <h3 className="mt-5 text-lg font-semibold">
                    {integration.name}
                  </h3>

                  <p className="mt-2 min-h-12 text-sm leading-6 text-gray-600">
                    {integration.description}
                  </p>

                  <button
                    onClick={() => connectProvider(integration.id)}
                    className="mt-5 w-full rounded-lg bg-gray-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-gray-700"
                  >
                    {isConnected
                      ? "Manage connection"
                      : `Connect ${integration.name}`}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Repository section */}
        <section className="rounded-xl border border-gray-200 bg-white p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-lg font-semibold">
                Connected repositories
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                Select repositories to start importing bugs.
              </p>
            </div>

            <div className="flex rounded-lg bg-gray-100 p-1">
              {(["github", "gitlab"] as const).map((provider) => (
                <button
                  key={provider}
                  onClick={() => setSelectedTab(provider)}
                  className={`rounded-md px-4 py-2 text-sm capitalize transition ${
                    selectedTab === provider
                      ? "bg-white font-medium shadow-sm"
                      : "text-gray-500"
                  }`}
                >
                  {provider}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-lg border border-dashed border-gray-300 p-10 text-center">
            <div className="text-3xl">📁</div>

            <h3 className="mt-3 font-medium">
              No repositories connected
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm text-gray-500">
              Connect your {selectedTab === "github" ? "GitHub" : "GitLab"}{" "}
              account and select repositories to display them here.
            </p>

            <button
              onClick={() => connectProvider(selectedTab)}
              className="mt-5 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium hover:bg-gray-50"
            >
              Connect {selectedTab === "github" ? "GitHub" : "GitLab"}
            </button>
          </div>
        </section>

        {/* Information */}
        <div className="rounded-xl border border-blue-100 bg-blue-50 p-4">
          <h3 className="text-sm font-semibold text-blue-900">
            How repository integration works
          </h3>

          <p className="mt-1 text-sm leading-6 text-blue-800">
            Once connected, you can import existing issues, sync new
            bugs, and collaborate with your team without leaving
            your bug triage workspace.
          </p>
        </div>
      </div>
    </main>
  );
}
