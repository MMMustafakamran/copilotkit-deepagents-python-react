// Doc: https://docs.copilotkit.ai/deepagents/quickstart ("Configure CopilotKit Provider", app/layout.tsx), verbatim.
import { Providers } from "./providers";
import "@copilotkit/react-core/v2/styles.css";
import "./globals.css"; // CHANGED: create-next-app's global stylesheet (Tailwind) kept for the guide pages

// ...

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en">
            <body>
                <Providers>
                    {children}
                </Providers>
            </body>
        </html>
    );
}
