import { createAuthClient } from "better-auth/react";
import {organizationClient} from "better-auth/client/plugins"
import {ssoClient} from "@better-auth/sso/client"

export const authClient = createAuthClient({
    plugins: [
        organizationClient(
            {
            
                teams: {
                    enabled: true,
                    maximumTeams: 3,
                    allowRemovingAllTeams: false
                }
            }
        ),
        ssoClient(),
    ]
});
