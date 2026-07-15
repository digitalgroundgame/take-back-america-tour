const productionHosts = [
  "takebackamericatour.com",
  "www.takebackamericatour.com",
  "tba-beta.digitalgroundgame.org",
];
const isProduction = productionHosts.includes(window.location.hostname);

const backend = isProduction
  ? {
      name: "github",
      repo: "digitalgroundgame/take-back-america-tour",
      branch: "main",
      base_url: window.location.origin,
      auth_endpoint: "api/cms/auth",
    }
  : getLocalBackend();

function getLocalBackend() {
  const localProxyHost =
    window.location.hostname === "::1" ? "[::1]" : window.location.hostname;

  return {
    name: "proxy",
    proxy_url: `${window.location.protocol}//${localProxyHost}:8081/api/v1`,
  };
}

const collections = [
  {
    name: "creators",
    label: "Creators",
    folder: "creators",
    create: true,
    slug: "{{slug}}",
    extension: "md",
    format: "frontmatter",
    fields: [
      { label: "Name", name: "name", widget: "string" },
      { label: "Founder", name: "founder", widget: "boolean", default: false, required: false },
      {
        label: "Photo",
        name: "photo",
        widget: "image",
        required: false,
        media_library: { config: { multiple: false } },
      },
      { label: "Instagram", name: "instagram", widget: "string", required: false },
      { label: "Bluesky", name: "bluesky", widget: "string", required: false },
      { label: "Facebook", name: "facebook", widget: "string", required: false },
      { label: "X", name: "x", widget: "string", required: false },
      { label: "TikTok", name: "tiktok", widget: "string", required: false },
      { label: "YouTube", name: "youtube", widget: "string", required: false },
      { label: "Discord", name: "discord", widget: "string", required: false },
      { label: "Twitch", name: "twitch", widget: "string", required: false },
      { label: "Threads", name: "threads", widget: "string", required: false },
      { label: "Website", name: "website", widget: "string", required: false },
      { label: "Biography", name: "biography", widget: "text", required: false },
      { label: "Visible", name: "visible", widget: "boolean", default: true },
    ],
  },
  {
    name: "events",
    label: "Events",
    folder: "events",
    create: true,
    slug: "{{slug}}",
    extension: "md",
    format: "frontmatter",
    fields: [
      { label: "Location", name: "location", widget: "string" },
      { label: "Address", name: "address", widget: "text" },
      { label: "Date", name: "date", widget: "datetime" },
      { label: "Time", name: "time", widget: "string" },
      { label: "Description", name: "description", widget: "markdown", required: false },
      { label: "Image", name: "image", widget: "image", required: false },
    ],
  },
];

window.CMS.init({
  config: {
    backend,
    local_backend: !isProduction,
    media_folder: "public/uploads",
    public_folder: "/uploads",
    collections,
  },
});
