"use client";

import * as React from "react";
import { authClient } from "@/lib/auth-client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Check } from "lucide-react";

type InviteRole = "member" | "admin" | "owner"; 

export function InviteMemberDialog({formTrigger}) {
  const [open, setOpen] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [role, setRole] = React.useState<InviteRole>("member");
  const [error, setError] = React.useState("");
  const [success, setSuccess] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);

  function resetForm() {
    setEmail("");
    setRole("member");
    setError("");
    setSuccess("");
  }

  async function handleInvite(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    const normalizedEmail = email.trim().toLowerCase();

    if (!normalizedEmail) {
      setError("Enter an email address.");
      return;
    }

    setIsLoading(true);

    try {
      const { error: inviteError } =
        await authClient.organization.inviteMember({
          email: normalizedEmail,
          role,
          resend: true
        });

      if (inviteError) {
        setError(inviteError.message ?? "Could not send the invitation.");
        return;
      }

      setSuccess(`Invitation sent to ${normalizedEmail}.`);
      setEmail("");
      setRole("member");

      // Keep the dialog open briefly so the success message is visible.
      // The user can close it with the dialog's close button.
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (!nextOpen) resetForm();
      }}
    >
      <DialogTrigger 
      render={formTrigger}
      >
   
      </DialogTrigger>

      <DialogContent className="border-[#27272A] bg-background text-foreground  rounded-sm max-w-lg">
        <DialogHeader>
          <DialogTitle className={`form-title`}>Invite a member</DialogTitle>
          <DialogDescription className="form-description">
            Send an invitation to join your organization.
          </DialogDescription>
        </DialogHeader> 

        <form onSubmit={handleInvite} className="space-y-5">
          <div className="space-y-2">
            <Label htmlFor="invite-email" className="input-label">Email address</Label>
            <Input
              id="invite-email"
              type="email"
              autoComplete="email"
              placeholder="name@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
              disabled={isLoading}
              className="input"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="invite-role" className="input-label">Role</Label>
            <Select
              value={role}
              onValueChange={(value) => setRole(value as InviteRole)}
              disabled={isLoading}
            >
              <SelectTrigger
                id="invite-role"
                className="select"
              >
                <SelectValue placeholder="Choose a role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="member">Member</SelectItem>
                <SelectItem value="admin">Admin</SelectItem>
              </SelectContent>
            </Select>
            <p className="text-sm text-[#A1A8A7]">
              Members have regular access. Admins can manage organization
              settings and members.
            </p>
          </div>

          {error && (
            <p role="alert" className="text-sm text-red-400">
              {error}
            </p>
          )}

          {success && (
            <p role="status" className="text-sm flex gap-1 items-center text-[#22D6AE]">
              <Check size={18} className="bg-[#1b3933]"/>{success}
            </p>
          )}

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
              disabled={isLoading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading || !email.trim()}
              className="bg-[#115E59] text-white hover:bg-[#0F766E]"
            >
              {isLoading ? "Sending..." : "Send invitation"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}