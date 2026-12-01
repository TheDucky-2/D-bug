import React from 'react'

const InviteMembers = () => {
  return (
    
    <div>
                <h2 className="text-2xl font-bold text-gray-900">
                  Invite your team
                </h2>
                <p className="text-gray-500 text-sm mt-2 mb-8">
                  Bring your teammates into {orgName}.
                </p>

                <label className="text-sm font-medium text-gray-700">
                  Team member emails
                </label>

                <div className="space-y-3 mt-3">
                  {emails.map((email, index) => (
                    <input
                      key={index}
                      type="email"
                      value={email}
                      onChange={(e) => updateEmail(index, e.target.value)}
                      placeholder="teammate@company.com"
                      className="w-full border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-violet-500"
                    />
                  ))}
                </div>

                <button
                  onClick={addEmail}
                  className="text-violet-600 text-sm font-medium mt-4"
                >
                  + Add another teammate
                </button>

                <label className="text-sm font-medium text-gray-700 block mt-7">
                  Default team role
                </label>
                <select className="w-full border border-gray-200 rounded-xl p-3 mt-2 mb-7 bg-white">
                  <option>Developer</option>
                  <option>QA Engineer</option>
                  <option>Viewer</option>
                </select>

                <button
                  onClick={() => alert("Workspace setup UI complete! Connect your backend to finish setup.")}
                  className="w-full bg-violet-600 hover:bg-violet-700 text-white py-3.5 rounded-xl font-semibold"
                >
                  Create workspace →
                </button>

                <button
                  onClick={() => alert("Workspace created!")}
                  className="w-full text-gray-500 text-sm mt-4"
                >
                  Skip for now
                </button>

                <button
                  onClick={() => setStep(1)}
                  className="w-full text-gray-400 text-sm mt-3"
                >
                  ← Back
                </button>
              </div>
  )
}

export default InviteMembers