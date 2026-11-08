import type { NextConfig } from "next";
const config: NextConfig = { poweredByHeader:false, reactStrictMode:true, transpilePackages:["@safeharbor/ui", "@safeharbor/contracts"], async headers(){return [{source:"/:path*",headers:[{key:"Content-Security-Policy",value:"default-src 'self'; connect-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'"},{key:"X-Robots-Tag",value:"noindex, nofollow"}]}]} };
export default config;
