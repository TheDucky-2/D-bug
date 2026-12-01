
export type User = {
    id: string;
    name: string;
    avatar?: string;
};

export const users: User[] = [
    {
        id: "1",
        name: "John Doe",
        avatar: "https://github.com/shadcn.png"
    },
    {
        id: "2",
        name: "Jane Smith",
        avatar: "https://github.com/shadcn.png"
    },
    {
        id: "3",
        name: "Alex Johnson",
        avatar: "https://github.com/shadcn.png"
    },
    {
        id: "4",
        name: "Emily Brown",
        avatar: "https://github.com/shadcn.png"
    },
    {
        id: "5",
        name: "Michael Wilson",
        avatar: "https://github.com/shadcn.png"
    }
];