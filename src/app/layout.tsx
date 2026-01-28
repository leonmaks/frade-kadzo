import { inter } from "@/assets/fonts"
import { APP_DSCR, APP_NAME } from "@/shared/config/defs"
import { cn } from "@/shared/lib/shadcn-ui-utils"
import type { Metadata } from "next"
import NextTopLoader from "nextjs-toploader"
import { ReactNode } from "react"
import { Toaster } from "sonner"
// import { AppProviders } from "./_app/app-providers"
import "./globals.css"

export const metadata: Metadata = {
  title: {
    template: `%s | ${APP_NAME}`,
    absolute: APP_NAME
  },
  description: APP_DSCR,
  applicationName: APP_NAME
}

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {

  return (
    <html
      lang="en"
      className={cn(
        // https://adoxography.github.io/tailwind-scrollbar/examples
        "scrollbar-thumb-sky-400 scrollbar-track-sky-50",
      )}
      suppressHydrationWarning
    >
      <body
        className={cn(
          "min-h-dvh min-w-dvh",
          // "flex flex-col",

          inter.className,

          "bg-background",
          "antialiased"
        )}
      >
        <NextTopLoader />
        {/* <AppProviders> */}
        {children}
        {/* </AppProviders> */}
        <Toaster
          position="bottom-right"
          richColors
        />
      </body>
    </html>
  )
}
