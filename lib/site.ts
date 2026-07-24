export const SITE_URL = "https://evan.sh"
export const SITE_NAME = "Evan MORVAN"
export const SITE_TITLE = "Evan MORVAN — Backend & Distributed Systems Engineer"
export const SITE_DESCRIPTION =
  "Backend and distributed systems engineer building secure developer infrastructure, real-time systems, and edge computing platforms."
export const SITE_KEYWORDS = [
  "Evan MORVAN",
  "evan.sh",
  "evansh",
  "evnsh",
  "backend engineer",
  "distributed systems engineer",
  "real-time systems",
  "container security",
  "Firecracker microVMs",
  "edge computing",
  "developer platforms",
  "qomro",
  "amadeus",
  "discord",
  "propel",
  "propel.sh",
  "qomro.com"
]
export const SOCIAL_LINKS = [
  "https://github.com/evnsh",
  "https://x.com/evandotsh",
  "https://linkedin.com/in/evansh",
]
export const X_HANDLE = "@evandotsh"
export const BRAND_ALIASES = ["evan.sh", "evansh", "evnsh"]
export const AVATAR_URL = "https://avatars.githubusercontent.com/u/56516450?v=4"

export function absoluteUrl(path = "/") {
  return new URL(path, SITE_URL).toString()
}

export function serializeJsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}
