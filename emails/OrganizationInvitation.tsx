
import { useTheme } from "@/context/ThemeContext";
import {
  Html,
  Head,
  Body,
  Container,
  Section,
  Text,
  Heading,
  Img,
  Button,
  Hr,
  Preview,
} from "@react-email/components";

interface OrganizationInvitationProps {
  name: string;
  inviterName: string;
  organizationName: string;
  role: string;
  appName: string;
  inviteUrl: string;
  email: string
}

export default function OrganizationInvitation({
  name,
  inviterName,
  organizationName,
  role,
  appName,
  inviteUrl,
}: OrganizationInvitationProps) {


  return (
    <Html>
      <Head />
      <Preview>
        You&apos;re invited to join {organizationName}!
      </Preview>

      <Body style={styles.body}>
        <Container style={styles.container}>

          {/* Header */}
          <Section style={styles.header}>
            <Img
              src="http://localhost:3000/d_bug.png"
              alt="D-Bug Logo"
              width="130"
              height="40"
              style={{
                display: "block",
                margin: "0 auto",
                alignSelf: "start"
              }}
            />
          </Section>

          {/* Main Card */}
          <Section style={styles.card}>

            <Heading style={styles.title}>
              You&apos;re invited to join the team.
            </Heading>

            <Text style={styles.text}>
              Hello {name},
            </Text>

            <Text style={styles.text}>
              <strong style={styles.white}>
                {inviterName}
              </strong>{" "}
              has invited you to join their organization.
            </Text>

            {/* Organization Details */}
            <Section style={styles.organization}>
              <Text style={styles.label}>
                ORGANIZATION
              </Text>

              <Heading style={styles.orgName}>
                {organizationName}
              </Heading>

              <Text style={styles.role}>
                ✓ {role}
              </Text>
            </Section>

            <Text style={styles.text}>
              Collaborate with your team, manage projects,
              and get everything done in one place.
            </Text>

            {/* CTA */}
            <Section style={styles.buttonContainer}>
              <Button
                href={inviteUrl}
                style={styles.button}
              >
                Accept Invitation →
              </Button>
            </Section>

            <Text style={styles.expiry}>
              This invitation expires in 24 hours.
            </Text>

            <Hr style={styles.divider} />

            <Text style={styles.smallText}>
              If the button doesn&apos;t work, copy and paste
              this link into your browser:
            </Text>

            <Text style={styles.link}>
              {inviteUrl}
            </Text>

            <Text style={styles.smallText}>
              If you weren&apos;t expecting this invitation,
              you can safely ignore this email.
            </Text>

          </Section>

          {/* Footer */}
          <Section style={styles.footer}>
            <Text style={styles.footerText}>
              © 2026 {appName}. All rights reserved.
            </Text>

            <Text style={styles.footerMuted}>
              Sent securely by {appName}
            </Text>
          </Section>

        </Container>
      </Body>
    </Html>
  );
}

const styles = {
  body: {
    backgroundColor: "#0b0d0e",
    fontFamily: "Arial, Helvetica, sans-serif",
    margin: "0 auto",
    padding: "40px 15px",
  },

  container: {
    maxWidth: "520px",
    margin: "0 auto",
  },

  header: {
    textAlign: "center" as const,
    paddingBottom: "24px",
    display: "flex"
  },

  logo: {
    color: "#f5f7f7",
    fontSize: "23px",
    fontWeight: "700",
    letterSpacing: "1px",
  },

  card: {
    backgroundColor: "#101112",
    border: "1px solid #27272A",
    borderRadius: "14px",
    padding: "32px 28px",
  },

  iconBox: {
    backgroundColor: "#0F2927",
    borderRadius: "12px",
    width: "48px",
    textAlign: "center" as const,
  },

  icon: {
    color: "#22d6ae",
    fontSize: "25px",
    padding: "10px",
    margin: "0",
  },

  title: {
    color: "#FAFAFA",
    fontSize: "27px",
    lineHeight: "1.3",
    margin: "24px 0",
  },

  text: {
    color: "#f5f7f7c9",
    fontSize: "14px",
    lineHeight: "1.8",
  },

  white: {
    color: "#f5f7f7",
  },

  organization: {
    backgroundColor: "#151718",
    border: "1px solid #176B63",
    borderRadius: "10px",
    padding: "18px",
    margin: "24px 0",
  },

  label: {
    color: "#777e7d",
    fontSize: "11px",
    fontWeight: "bold",
    letterSpacing: "1px",
  },

  orgName: {
    color: "#f5f7f7",
    fontSize: "20px",
    margin: "10px 0",
  },

  role: {
    color: "#22d6ae",
    fontSize: "13px",
  },

  buttonContainer: {
    textAlign: "center" as const,
    margin: "30px 0",
  },

  button: {
    backgroundColor: "#115E59",
    color: "#ffffff",
    padding: "15px 28px",
    borderRadius: "8px",
    fontSize: "15px",
    fontWeight: "bold",
    textDecoration: "none",
  },

  expiry: {
    color: "#777e7d",
    fontSize: "12px",
    textAlign: "center" as const,
  },

  divider: {
    borderColor: "#27272A",
    margin: "25px 0",
  },

  smallText: {
    color: "#777e7d",
    fontSize: "12px",
    lineHeight: "1.7",
  },

  link: {
    color: "#22d6ae",
    fontSize: "12px",
    lineHeight: "1.7",
    wordBreak: "break-all" as const,
  },

  footer: {
    textAlign: "center" as const,
    padding: "20px 0",
  },

  footerText: {
    color: "#777e7d",
    fontSize: "12px",
  },

  footerMuted: {
    color: "#4d5352",
    fontSize: "11px",
  },
};
