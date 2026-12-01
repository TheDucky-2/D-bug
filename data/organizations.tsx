import {users, subscriptions} from "./users"
import type { Organization } from "@/types/organization";


export const organizations: Organization[] = [
    {
        id: "ORG001",
        name: "TechNova Solutions",
        logoURL: "https://placehold.co/200x200/2563eb/ffffff?text=TN",
        teams: [],
        projects: [],
        users: [users[0], users[1], users[2]],
        subscription: subscriptions[1]
    },
    {
        id: "ORG002",
        name: "PixelCraft Studios",
        logoURL: "https://placehold.co/200x200/7c3aed/ffffff?text=PC",
        teams: [],
        projects: [],
        users: [users[3], users[4]],
        subscription: subscriptions[0]
    },
    {
        id: "ORG003",
        name: "CloudSync Technologies",
        logoURL: "https://placehold.co/200x200/0891b2/ffffff?text=CS",
        teams: [],
        projects: [],
        users: [users[5], users[6], users[7]],
        subscription: subscriptions[1]
    },
    {
        id: "ORG004",
        name: "BrightPath Digital",
        logoURL: "https://placehold.co/200x200/ea580c/ffffff?text=BP",
        teams: [],
        projects: [],
        users: [users[8], users[9]],
        subscription: subscriptions[0]
    },
    {
        id: "ORG005",
        name: "NextGen Innovations",
        logoURL: "https://placehold.co/200x200/16a34a/ffffff?text=NG",
        teams: [],
        projects: [],
        users: [users[10], users[11], users[12]],
        subscription: subscriptions[1]
    },
    {
        id: "ORG006",
        name: "CodeSphere",
        logoURL: "https://placehold.co/200x200/db2777/ffffff?text=CS",
        teams: [],
        projects: [],
        users: [users[13], users[14]],
        subscription: subscriptions[0]
    },
    {
        id: "ORG007",
        name: "DataBridge Analytics",
        logoURL: "https://placehold.co/200x200/4f46e5/ffffff?text=DB",
        teams: [],
        projects: [],
        users: [users[15], users[16]],
        subscription: subscriptions[1]
    },
    {
        id: "ORG008",
        name: "AppWorks Studio",
        logoURL: "https://placehold.co/200x200/ca8a04/ffffff?text=AW",
        teams: [],
        projects: [],
        users: [users[17], users[18]],
        subscription: subscriptions[0]
    },
    {
        id: "ORG009",
        name: "Vertex Systems",
        logoURL: "https://placehold.co/200x200/475569/ffffff?text=VS",
        teams: [],
        projects: [],
        users: [users[19], users[0], users[5]],
        subscription: subscriptions[1]
    },
    {
        id: "ORG010",
        name: "Infinity Labs",
        logoURL: "https://placehold.co/200x200/9333ea/ffffff?text=IL",
        teams: [],
        projects: [],
        users: [users[2], users[8], users[12]],
        subscription: subscriptions[0]
    }
];