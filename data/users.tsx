
import type { User } from "@/types/user";
import type { Subscription } from "@/types/subscription";

export const subscriptions: Subscription[] = [
    {
        id: "SUB001",
        name: "Basic",
        price: 9.99
    },
    {
        id: "SUB002",
        name: "Pro",
        price: 19.99
    }
];

export const users: User[] = [
    {
        id: "USR001",
        name: "John Smith",
        emailAddress: "john.smith@example.com",
        createdAt: "2026-01-15T10:30:00Z",
        password: "Password@123",
        isActive: true,
        subscription: subscriptions[1]
    },
    {
        id: "USR002",
        name: "Emma Johnson",
        emailAddress: "emma.johnson@example.com",
        createdAt: "2026-01-18T09:15:00Z",
        password: "Password@123",
        isActive: true,
        subscription: subscriptions[0]
    },
    {
        id: "USR003",
        name: "Michael Brown",
        emailAddress: "michael.brown@example.com",
        createdAt: "2026-02-02T14:20:00Z",
        password: "Password@123",
        isActive: false,
        subscription: subscriptions[0]
    },
    {
        id: "USR004",
        name: "Sophia Davis",
        emailAddress: "sophia.davis@example.com",
        createdAt: "2026-02-10T11:45:00Z",
        password: "Password@123",
        isActive: true,
        subscription: subscriptions[1]
    },
    {
        id: "USR005",
        name: "James Wilson",
        emailAddress: "james.wilson@example.com",
        createdAt: "2026-02-15T08:30:00Z",
        password: "Password@123",
        isActive: true,
        subscription: subscriptions[0]
    },
    {
        id: "USR006",
        name: "Olivia Martinez",
        emailAddress: "olivia.martinez@example.com",
        createdAt: "2026-03-01T12:00:00Z",
        password: "Password@123",
        isActive: true,
        subscription: subscriptions[1]
    },
    {
        id: "USR007",
        name: "William Anderson",
        emailAddress: "william.anderson@example.com",
        createdAt: "2026-03-05T16:10:00Z",
        password: "Password@123",
        isActive: false,
        subscription: subscriptions[0]
    },
    {
        id: "USR008",
        name: "Ava Thomas",
        emailAddress: "ava.thomas@example.com",
        createdAt: "2026-03-12T10:25:00Z",
        password: "Password@123",
        isActive: true,
        subscription: subscriptions[1]
    },
    {
        id: "USR009",
        name: "Benjamin Taylor",
        emailAddress: "benjamin.taylor@example.com",
        createdAt: "2026-03-20T13:40:00Z",
        password: "Password@123",
        isActive: true,
        subscription: subscriptions[0]
    },
    {
        id: "USR010",
        name: "Isabella Moore",
        emailAddress: "isabella.moore@example.com",
        createdAt: "2026-04-01T09:00:00Z",
        password: "Password@123",
        isActive: true,
        subscription: subscriptions[1]
    },
    {
        id: "USR011",
        name: "Lucas Jackson",
        emailAddress: "lucas.jackson@example.com",
        createdAt: "2026-04-08T15:30:00Z",
        password: "Password@123",
        isActive: false,
        subscription: subscriptions[0]
    },
    {
        id: "USR012",
        name: "Mia White",
        emailAddress: "mia.white@example.com",
        createdAt: "2026-04-15T11:20:00Z",
        password: "Password@123",
        isActive: true,
        subscription: subscriptions[1]
    },
    {
        id: "USR013",
        name: "Ethan Harris",
        emailAddress: "ethan.harris@example.com",
        createdAt: "2026-05-02T08:45:00Z",
        password: "Password@123",
        isActive: true,
        subscription: subscriptions[0]
    },
    {
        id: "USR014",
        name: "Charlotte Martin",
        emailAddress: "charlotte.martin@example.com",
        createdAt: "2026-05-10T14:15:00Z",
        password: "Password@123",
        isActive: true,
        subscription: subscriptions[1]
    },
    {
        id: "USR015",
        name: "Alexander Thompson",
        emailAddress: "alexander.thompson@example.com",
        createdAt: "2026-05-18T10:50:00Z",
        password: "Password@123",
        isActive: false,
        subscription: subscriptions[1]
    },
    {
        id: "USR016",
        name: "Amelia Garcia",
        emailAddress: "amelia.garcia@example.com",
        createdAt: "2026-06-01T12:35:00Z",
        password: "Password@123",
        isActive: true,
        subscription: subscriptions[0]
    },
    {
        id: "USR017",
        name: "Daniel Robinson",
        emailAddress: "daniel.robinson@example.com",
        createdAt: "2026-06-12T16:00:00Z",
        password: "Password@123",
        isActive: true,
        subscription: subscriptions[1]
    },
    {
        id: "USR018",
        name: "Harper Clark",
        emailAddress: "harper.clark@example.com",
        createdAt: "2026-07-05T09:40:00Z",
        password: "Password@123",
        isActive: false,
        subscription: subscriptions[0]
    },
    {
        id: "USR019",
        name: "Henry Lewis",
        emailAddress: "henry.lewis@example.com",
        createdAt: "2026-07-15T13:25:00Z",
        password: "Password@123",
        isActive: true,
        subscription: subscriptions[1]
    },
    {
        id: "USR020",
        name: "Evelyn Walker",
        emailAddress: "evelyn.walker@example.com",
        createdAt: "2026-08-01T10:10:00Z",
        password: "Password@123",
        isActive: true,
        subscription: subscriptions[0]
    }
];

