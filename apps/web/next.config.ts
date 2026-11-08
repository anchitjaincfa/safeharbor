import type { NextConfig } from "next";
const config: NextConfig = { poweredByHeader: false, reactStrictMode: true, transpilePackages: ["@safeharbor/ui", "@safeharbor/contracts"] };
export default config;
