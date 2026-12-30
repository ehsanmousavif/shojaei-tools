import type { Metadata } from "next";
import localFont from "next/font/local";
import { STORE_INFO } from "@/constants/store";
import { ProductSheetProvider } from "@/providers/ProductSheetProvider";
import { StoreProvider } from "@/providers/StoreProvider";
import "./globals.css";

const peyda = localFont({
  src: [
    { path: "../public/fonts/peyda-thin.woff2", weight: "100", style: "normal" },
    {
      path: "../public/fonts/peyda-extralight.woff2",
      weight: "200",
      style: "normal",
    },
    { path: "../public/fonts/peyda-light.woff2", weight: "300", style: "normal" },
    {
      path: "../public/fonts/peyda-regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/peyda-medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../public/fonts/peyda-semibold.woff2",
      weight: "600",
      style: "normal",
    },
    { path: "../public/fonts/peyda-bold.woff2", weight: "700", style: "normal" },
    {
      path: "../public/fonts/peyda-extrabold.woff2",
      weight: "800",
      style: "normal",
    },
    { path: "../public/fonts/peyda-black.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-peyda",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: `${STORE_INFO.name} | فروشگاه تخصصی ابزارآلات صنعتی و کارگاهی`,
    template: `%s | ${STORE_INFO.name}`,
  },
  description: STORE_INFO.tagline,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fa"
      dir="rtl"
      data-theme="shujaei"
      className={`light ${peyda.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground font-sans">
        <StoreProvider>
          <ProductSheetProvider>{children}</ProductSheetProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
