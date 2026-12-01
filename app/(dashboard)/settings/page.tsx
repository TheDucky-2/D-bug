
"use client";

import { useState } from "react";


const headingColor = "dark:text-zinc-400 text-zinc-800"
const subheadingColor = "text-zinc-700/70 dark:text-zinc-600"
const formLabelColor  = "text-zinc-700/70 dark:text-zinc-500"
const inputColor = "text-gray-700 dark:text-gray-400"

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    name: "My Project",
    description: "A brief description of your project.",
    url: "https://myproject.com",
    visibility: "private",
    emailNotifications: true,
    activityNotifications: false,
  });

  const [saved, setSaved] = useState(false);

  function updateSetting(key: string, value: string | boolean) {
    setSettings((prev) => ({ ...prev, [key]: value }));
    setSaved(false);
  }

  function handleSave() {
    // Connect this to your API or database.
    console.log("Saving settings:", settings);
    setSaved(true);
  }

  function handleReset() {
    setSettings({
      name: "My Project",
      description: "A brief description of your project.",
      url: "https://myproject.com",
      visibility: "private",
      emailNotifications: true,
      activityNotifications: false,
    });
    setSaved(false);
  }

  return (
    <main className="min-h-screen  px-4 py-10 overflow-y-auto text-gray-900 sm:px-8">
      <div className="mx-auto max-w-5xl">
        {/* Header */}
        <div className="mb-8">
          <p className="text-sm font-medium text-gray-500">
            Dashboard / Settings
          </p>
          <h2 className={`${headingColor} mt-2 text-3xl font-bold tracking-tight`}>
            Settings
          </h2>
          <p className={`mt-2 text-lg ${subheadingColor}`}>
            Manage your project details, access, and preferences.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-[220px_1fr]">
          {/* Sidebar */}
          <aside>
            <nav className="flex flex-col gap-1">
              {[
                "General",
                "Access & visibility",
                "Notifications",
                "Danger zone",
              ].map((item, index) => (
                <a
                  key={item}
                  href={`#${["general", "access", "notifications", "danger"][index]}`}
                  className={` px-4 py-3 text-sm font-medium ${
                    index === 0
                      ? "bg-zinc-800 text-teal-400 shadow-sm"
                      : "text-zinc-300 hover:bg-zinc-700"
                  }`}
                >
                  {item}
                </a>
              ))}
            </nav>
          </aside>

          {/* Settings content */}
          <div className="space-y-6">
            {/* General */}
            <section
              id="general"
              className="rounded-xl border border-gray-200  p-6"
            >
              <h2 className={`text-lg font-semibold ${formLabelColor}`}>General</h2>
              <p className="mt-1 text-sm text-gray-500">
                Update your project's basic information.
              </p>

              <div className="mt-6 space-y-5">
                <div>
                  <label className={`${formLabelColor} mb-2 block text-sm font-medium`}>
                    Project name
                  </label>
                  <input
                    value={settings.name}
                    onChange={(e) =>
                      updateSetting("name", e.target.value)
                    }
                    className={`${inputColor} w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500`}
                  />
                </div>

                <div>
                  <label className={`${formLabelColor} mb-2 block text-sm font-medium`}>
                    Description
                  </label>
                  <textarea
                    value={settings.description}
                    onChange={(e) =>
                      updateSetting("description", e.target.value)
                    }
                    rows={3}
                    className={`${inputColor} w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500`}
                  />
                </div>

                <div>
              <label className={`${formLabelColor} mb-2 block text-sm font-medium`}>
                    Project URL
                  </label>
                  <input
                    type="url"
                    value={settings.url}
                    onChange={(e) =>
                      updateSetting("url", e.target.value)
                    }
                                        className={`${inputColor} w-full rounded-lg border border-gray-300 px-3 py-2.5 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500`}
                  />
                </div>
              </div>
            </section>

            {/* Access */}
            <section
              id="access"
              className="rounded-xl border border-gray-200  p-6"
            >
              <h2 className="text-lg font-semibold">
                Access & visibility
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Control who can access your project.
              </p>

              <div className="mt-6">
                <label className="mb-2 block text-sm font-medium">
                  Project visibility
                </label>
                <select
                  value={settings.visibility}
                  onChange={(e) =>
                    updateSetting("visibility", e.target.value)
                  }
                  className="w-full rounded-lg border border-gray-300  px-3 py-2.5 text-sm outline-none focus:border-blue-500"
                >
                  <option value="private">Private — Only invited members</option>
                  <option value="public">Public — Anyone can view</option>
                </select>
              </div>
            </section>

            {/* Notifications */}
            <section
              id="notifications"
              className="rounded-xl border border-gray-200  p-6"
            >
              <h2 className="text-lg font-semibold">Notifications</h2>
              <p className="mt-1 text-sm text-gray-500">
                Choose which project updates you receive.
              </p>

              <div className="mt-6 divide-y divide-gray-100">
                <Toggle
                  title="Email notifications"
                  description="Receive important project updates by email."
                  checked={settings.emailNotifications}
                  onChange={(value) =>
                    updateSetting("emailNotifications", value)
                  }
                />

                <Toggle
                  title="Activity notifications"
                  description="Get notified when members make changes."
                  checked={settings.activityNotifications}
                  onChange={(value) =>
                    updateSetting("activityNotifications", value)
                  }
                />
              </div>
            </section>

            {/* Danger zone */}
            <section
              id="danger"
              className="rounded-xl border border-red-200  p-6"
            >
              <h2 className="text-lg font-semibold text-red-600">
                Danger zone
              </h2>
              <p className="mt-1 text-sm text-gray-500">
                Actions here can affect your entire project.
              </p>

              <div className="mt-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-medium">Delete project</p>
                  <p className="mt-1 text-sm text-gray-500">
                    Permanently delete this project and its data.
                  </p>
                </div>
                <button
                  onClick={() =>
                    window.alert(
                      "Connect this action to your project deletion API."
                    )
                  }
                  className="rounded-lg border border-red-300 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-300"
                >
                  Delete project
                </button>
              </div>
            </section>

            {/* Footer actions */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-200  p-4">
              <button
                onClick={handleReset}
                className="text-sm font-medium text-gray-600 hover:text-gray-900"
              >
                Reset changes
              </button>

              <div className="flex items-center gap-3">
                {saved && (
                  <span className="text-sm text-green-600">
                    Changes saved
                  </span>
                )}

                <button
                  onClick={handleSave}
                  className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-700"
                >
                  Save changes
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

function Toggle({
  title,
  description,
  checked,
  onChange,
}: {
  title: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div>
        <p className="text-sm font-medium">{title}</p>
        <p className="mt-1 text-sm text-gray-500">{description}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          checked ? "bg-blue-600" : "bg-gray-300"
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
            checked ? "translate-x-5" : "translate-x-0.5"
          }`}
        />
      </button>
    </div>
  );
}
