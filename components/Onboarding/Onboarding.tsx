
"use client";

import { useState } from "react";
import Welcome from "./Welcome"
import CreateOrganization from "./CreateOrganization";
import ConnectGithub from "./ConnectGithub";

export default function Onboarding() {
  const [step, setStep] = useState(0);
  const [orgName, setOrgName] = useState("");
  const [workspace, setWorkspace] = useState("");
  const [role, setRole] = useState("Developer");
  const [emails, setEmails] = useState([""]);

  const addEmail = () => setEmails([...emails, ""]);

  const updateEmail = (index: number, value: string) => {
    setEmails(emails.map((e, i) => i === index ? value : e));
  };

  const createWorkspace = () => {
    if (!orgName.trim() || !workspace.trim()) return;
    setStep(2);
  };

  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      

          {/* Right onboarding panel */}
          <section className="p-8 md:p-12 flex flex-col justify-center">

            {step !== 0 && (
              <>
                <div className="flex items-center gap-2 mb-3">
                  <span className={`h-1.5 flex-1 rounded-full ${step >= 1 ? "bg-violet-600" : "bg-gray-200"}`} />
                  <span className={`h-1.5 flex-1 rounded-full ${step >= 2 ? "bg-violet-600" : "bg-gray-200"}`} />
                </div>
                <p className="text-xs text-gray-400 mb-8">
                  STEP {step} OF 2
                </p>
              </>
            )}

            {/* Welcome */}
            {step === 0 && <Welcome step={0} setStep={setStep}/>}

            {/* Step 1 */}
            {step === 1 && (
        <CreateOrganization
        step={step}
        setStep={setStep}/>


            )}

            {/* Step 2 */}
            {step === 2 && (
              <ConnectGithub/>
            )}
          </section>

    </main>
  );
}
