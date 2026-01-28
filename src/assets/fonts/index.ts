import localFont from "next/font/local"

export const inter = localFont({
  src: "./Inter-VariableFont_opsz,wght.woff2",
  // variable: "--font-roboto-bold"
  // weight: "100 900",
  preload: false
})

export const interItalic = localFont({
  src: "./Inter-Italic-VariableFont_opsz,wght.woff2",
  // variable: "--font-roboto-bold"
  // weight: "100 900",
  preload: false
})

export const geistSans = localFont({
  src: "./GeistVF.woff",
  // variable: "--font-geist-sans",
  // weight: "100 900",
  preload: false
})

export const geistMono = localFont({
  src: "./GeistMonoVF.woff",
  // variable: "--font-geist-mono",
  // weight: "100 900",
  preload: false
})

export const robotoBold = localFont({
  src: "./Roboto-Bold-webfont.woff",
  // variable: "--font-roboto-bold"
  // weight: "100 900",
  preload: false
})
