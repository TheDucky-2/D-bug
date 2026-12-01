import type { Bug } from '@/types/bug';

export const bugs: Bug[] = [
  {
    id: "BUG-001",
    title: "Login button remains disabled after entering valid credentials",
    description:
      "The login button stays disabled even after entering a valid email and password. Refreshing the page fixes the issue temporarily.",
    status: "open",
    priority: "P1",
    severity: "critical",
    assignee: "john.doe",
    reporter: "alice.smith",
    labels: ["authentication", "frontend"],
    projectId: "project-1",
    createdAt: "2026-08-18T09:32:00Z",
    updatedAt: "2026-08-21T14:12:00Z",
    stepsToReproduce: [
      "Open the login page.",
      "Enter a valid email address.",
      "Enter a valid password.",
      "Observe the login button.",
    ],
    expectedResult:
      "The login button should become enabled after valid credentials are entered.",
    actualResult:
      "The login button remains disabled even though the credentials are valid. Refreshing the page temporarily fixes the issue.",
    stackTrace: undefined,
    environment: "Chrome 139, Windows 11, Production",
    comments: [
      "Issue appears to occur intermittently after navigating back to the login page.",
    ],
    attachments: [
      {
        id: "ATT-001",
        fileName: "login-button-disabled.png",
        fileType: "image/png",
        url: "/attachments/login-button-disabled.png",
        size: 184320,
      },
      {
        id: "ATT-002",
        fileName: "login-validation-console.txt",
        fileType: "text/plain",
        url: "/attachments/login-validation-console.txt",
        size: 4821,
      },
    ],
  },

  {
    id: "BUG-002",
    title: "Dashboard takes more than 10 seconds to load",
    description:
      "The dashboard becomes extremely slow when a workspace contains more than 500 issues.",
    status: "open",
    priority: "P2",
    severity: "high",
    assignee: "sarah.jones",
    reporter: "mike.wilson",
    labels: ["performance", "dashboard"],
    projectId: "project-1",
    createdAt: "2026-08-17T11:20:00Z",
    updatedAt: "2026-08-20T16:45:00Z",
    stepsToReproduce: [
      "Open a workspace containing more than 500 issues.",
      "Navigate to the dashboard.",
      "Wait for the dashboard to finish loading.",
    ],
    expectedResult:
      "The dashboard should load within a reasonable amount of time.",
    actualResult:
      "The dashboard takes more than 10 seconds to load and becomes noticeably unresponsive during loading.",
    stackTrace: undefined,
    environment: "Chrome 139, macOS 15, Production",
    comments: [
      "Performance degradation becomes more noticeable as the number of issues increases.",
    ],
    attachments: [
      {
        id: "ATT-003",
        fileName: "dashboard-load-time.png",
        fileType: "image/png",
        url: "/attachments/dashboard-load-time.png",
        size: 256781,
      },
      {
        id: "ATT-004",
        fileName: "dashboard-performance.har",
        fileType: "application/json",
        url: "/attachments/dashboard-performance.har",
        size: 1843200,
      },
    ],
  },

  {
    id: "BUG-003",
    title: "User avatar disappears after changing profile picture",
    description:
      "After uploading a new profile picture, the avatar disappears from the navigation bar until the user refreshes the application.",
    status: "in progress",
    priority: "P4",
    severity: "low",
    assignee: "john.doe",
    reporter: "alice.smith",
    labels: ["profile", "frontend"],
    projectId: "project-1",
    createdAt: "2026-08-19T08:15:00Z",
    updatedAt: "2026-08-22T10:30:00Z",
    stepsToReproduce: [
      "Open the user profile settings.",
      "Upload a new profile picture.",
      "Save the profile changes.",
      "Navigate back to the main application.",
      "Observe the avatar in the navigation bar.",
    ],
    expectedResult:
      "The newly uploaded profile picture should immediately appear as the user's avatar.",
    actualResult:
      "The avatar disappears from the navigation bar until the application is refreshed.",
    stackTrace: undefined,
    environment: "Firefox 141, Windows 11, Production",
    comments: [
      "The uploaded image is saved successfully and appears after refreshing.",
    ],
    attachments: [
      {
        id: "ATT-005",
        fileName: "avatar-missing-after-upload.png",
        fileType: "image/png",
        url: "/attachments/avatar-missing-after-upload.png",
        size: 142650,
      },
    ],
  },

  {
    id: "BUG-004",
    title: "Comments are duplicated when submitting quickly",
    description:
      "Clicking the submit button multiple times before the request completes creates duplicate comments.",
    status: "in progress",
    priority: "P2",
    severity: "high",
    assignee: "mike.wilson",
    reporter: "john.doe",
    labels: ["comments", "backend"],
    projectId: "project-1",
    createdAt: "2026-08-16T13:40:00Z",
    updatedAt: "2026-08-21T09:20:00Z",
    stepsToReproduce: [
      "Open an existing bug.",
      "Enter a comment.",
      "Click the submit button multiple times quickly.",
      "Wait for the requests to complete.",
      "Check the comment list.",
    ],
    expectedResult:
      "Only one comment should be created regardless of how many times the submit button is clicked while the request is processing.",
    actualResult:
      "Multiple identical comments are created when the submit button is clicked repeatedly.",
    stackTrace: undefined,
    environment: "Chrome 139, Windows 11, Production",
    comments: [
      "The issue appears to be related to missing request deduplication or button state handling.",
    ],
    attachments: [
      {
        id: "ATT-006",
        fileName: "duplicate-comments.png",
        fileType: "image/png",
        url: "/attachments/duplicate-comments.png",
        size: 198432,
      },
      {
        id: "ATT-007",
        fileName: "duplicate-comment-network-log.txt",
        fileType: "text/plain",
        url: "/attachments/duplicate-comment-network-log.txt",
        size: 9234,
      },
    ],
  },

  {
    id: "BUG-005",
    title: "Kanban cards jump when dragging between columns",
    description:
      "Dragging an issue from one column to another causes the card position to jump unexpectedly before settling into the new column.",
    status: "in progress",
    priority: "P3",
    severity: "medium",
    assignee: "sarah.jones",
    reporter: "alice.smith",
    labels: ["kanban", "frontend", "ui"],
    projectId: "project-1",
    createdAt: "2026-08-20T10:05:00Z",
    updatedAt: "2026-08-22T12:15:00Z",
    stepsToReproduce: [
      "Open the Kanban board.",
      "Select an issue card.",
      "Drag the card from one column to another.",
      "Observe the card position during the drag and drop operation.",
    ],
    expectedResult:
      "The card should move smoothly and remain aligned with the drop position.",
    actualResult:
      "The card jumps to an unexpected position before settling into the destination column.",
    stackTrace: undefined,
    environment: "Chrome 139, Windows 11, Production",
    comments: [
      "The behavior is more noticeable when columns contain a large number of cards.",
    ],
    attachments: [
      {
        id: "ATT-008",
        fileName: "kanban-card-jump.png",
        fileType: "image/png",
        url: "/attachments/kanban-card-jump.png",
        size: 231904,
      },
      {
        id: "ATT-009",
        fileName: "kanban-drag-recording.mp4",
        fileType: "video/mp4",
        url: "/attachments/kanban-drag-recording.mp4",
        size: 4832912,
      },
    ],
  },

  {
    id: "BUG-006",
    title: "Email notification is not sent when a bug is assigned",
    description:
      "Users do not receive an email notification when another team member assigns an issue to them.",
    status: "open",
    priority: "P1",
    severity: "critical",
    assignee: "mike.wilson",
    reporter: "sarah.jones",
    labels: ["notifications", "email"],
    projectId: "project-1",
    createdAt: "2026-08-15T15:25:00Z",
    updatedAt: "2026-08-19T17:00:00Z",
    stepsToReproduce: [
      "Open an existing bug.",
      "Assign the bug to another team member.",
      "Save the assignment.",
      "Check the assigned user's email inbox.",
    ],
    expectedResult:
      "The assigned user should receive an email notification about the new assignment.",
    actualResult:
      "No assignment notification email is received.",
    stackTrace: undefined,
    environment: "Production, Email notifications enabled",
    comments: [
      "The assignment itself is saved successfully in the application.",
    ],
    attachments: [
      {
        id: "ATT-010",
        fileName: "missing-assignment-email.png",
        fileType: "image/png",
        url: "/attachments/missing-assignment-email.png",
        size: 173824,
      },
    ],
  },

  {
    id: "BUG-007",
    title: "Search does not find issues by label",
    description:
      "Searching for a label such as 'frontend' returns no results even when multiple issues contain that label.",
    status: "resolved",
    priority: "P3",
    severity: "medium",
    assignee: "john.doe",
    reporter: "mike.wilson",
    labels: ["search", "filters"],
    projectId: "project-1",
    createdAt: "2026-08-14T09:10:00Z",
    updatedAt: "2026-08-18T11:50:00Z",
    stepsToReproduce: [
      "Open the issue search page.",
      "Enter a label such as 'frontend' in the search field.",
      "Run the search.",
      "Review the returned issues.",
    ],
    expectedResult:
      "All issues containing the searched label should be returned.",
    actualResult:
      "No results are returned even though multiple issues have the searched label.",
    stackTrace: undefined,
    environment: "Chrome 139, Windows 11, Production",
    comments: [
      "Searching by title and description continues to work as expected.",
    ],
    attachments: [],
  },

  {
    id: "BUG-008",
    title: "Password reset link returns an expired token error",
    description:
      "Users occasionally receive an expired-token error immediately after requesting a password reset.",
    status: "in review",
    priority: "P1",
    severity: "critical",
    assignee: "john.doe",
    reporter: "alice.smith",
    labels: ["authentication", "security", "backend"],
    projectId: "project-1",
    createdAt: "2026-08-12T07:45:00Z",
    updatedAt: "2026-08-20T13:30:00Z",
    stepsToReproduce: [
      "Open the password reset page.",
      "Enter a registered email address.",
      "Request a password reset.",
      "Open the password reset email immediately.",
      "Click the reset link.",
    ],
    expectedResult:
      "The password reset link should be valid until its configured expiration time.",
    actualResult:
      "The reset page occasionally reports that the token has already expired immediately after the request.",
    stackTrace: undefined,
    environment: "Production, Email delivery via transactional email service",
    comments: [
      "The issue appears to be intermittent and may be related to token generation or server time synchronization.",
    ],
    attachments: [
      {
        id: "ATT-011",
        fileName: "expired-reset-token.png",
        fileType: "image/png",
        url: "/attachments/expired-reset-token.png",
        size: 165432,
      },
      {
        id: "ATT-012",
        fileName: "password-reset-request.log",
        fileType: "text/plain",
        url: "/attachments/password-reset-request.log",
        size: 12754,
      },
    ],
  },

  {
    id: "BUG-009",
    title: "Bug priority is not updated in activity history",
    description:
      "Changing the bug priority works correctly, but the activity timeline does not record the change.",
    status: "resolved",
    priority: "P3",
    severity: "medium",
    assignee: "sarah.jones",
    reporter: "john.doe",
    labels: ["activity", "audit-log"],
    projectId: "project-1",
    createdAt: "2026-08-11T12:20:00Z",
    updatedAt: "2026-08-17T15:10:00Z",
    stepsToReproduce: [
      "Open an existing bug.",
      "Change its priority.",
      "Save the changes.",
      "Open the activity history.",
      "Review the recorded events.",
    ],
    expectedResult:
      "The activity history should contain an entry showing the previous and new priority.",
    actualResult:
      "The priority is updated successfully, but no corresponding activity history entry is created.",
    stackTrace: undefined,
    environment: "Production",
    comments: [
      "Bug status is resolved; monitoring is recommended to ensure the activity event is recorded consistently.",
    ],
    attachments: [
      {
        id: "ATT-013",
        fileName: "missing-priority-history.png",
        fileType: "image/png",
        url: "/attachments/missing-priority-history.png",
        size: 187621,
      },
    ],
  },

  {
    id: "BUG-016",
    title: "Submit button remains disabled after fixing validation errors",
    description:
      "After correcting all required form fields, the submit button remains disabled until the user refreshes the page.",
    status: "in review",
    priority: "P1",
    severity: "high",
    assignee: "jane.doe",
    reporter: "alice.smith",
    labels: ["forms", "frontend", "validation"],
    projectId: "project-1",
    createdAt: "2026-08-22T10:15:00Z",
    updatedAt: "2026-08-22T10:15:00Z",
    stepsToReproduce: [
      "Open a form containing required fields.",
      "Enter invalid values to trigger validation errors.",
      "Correct all invalid values.",
      "Verify that all validation errors are cleared.",
      "Observe the submit button.",
    ],
    expectedResult:
      "The submit button should become enabled once all required fields contain valid values.",
    actualResult:
      "The submit button remains disabled even after all validation errors have been corrected. Refreshing the page enables the button.",
    stackTrace: undefined,
    environment: "Chrome 139, Windows 11, Production",
    comments: [
      "Likely related to stale frontend validation state after validation errors are cleared.",
    ],
    attachments: [
      {
        id: "ATT-014",
        fileName: "submit-button-disabled.png",
        fileType: "image/png",
        url: "/attachments/submit-button-disabled.png",
        size: 152876,
      },
    ],
  },
];
