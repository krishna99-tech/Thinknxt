import Link from "next/link";

const PRODUCTS = [
  {
    tag: "HARDWARE + FIRMWARE",
    title: "ThingsNXT Edge Node Kit",
    description:
      "Pre-configured ESP32 & microcontroller telemetry firmware that connects physical sensors and relays straight to your workspace.",
    features: [
      "MQTT (port 1883) & HTTP REST ingest",
      "Auto-reconnect & device token auth",
      "Downlink relay, LED & PWM control",
      "OTA firmware release management",
    ],
    cta: "View Integration Docs",
    href: "/documentation",
    primary: true,
  },
  {
    tag: "CLOUD SOFTWARE",
    title: "ThingsNXT Telemetry Cloud",
    description:
      "High-throughput IoT ingestion and analytics platform powered by FastAPI, Kafka, Redis, MongoDB, and InfluxDB.",
    features: [
      "Sub-100ms live WebSocket streaming",
      "Custom drag-and-drop widget dashboards",
      "Multi-tenant workspaces & RBAC",
      "GraphQL cockpit & REST APIs",
    ],
    cta: "Launch Web Console",
    href: "/login",
    primary: true,
  },
  {
    tag: "MOBILE APP (ANDROID & iOS)",
    title: "ThingsNXT Mobile App",
    description:
      "Monitor live sensor streams, toggle actuators remotely, and receive real-time threshold alerts on the go.",
    features: [
      "Live device status & telemetry charts",
      "One-tap switches, sliders & LED control",
      "Workspace switcher & pinned boards",
      "Real-time alert & push notifications",
    ],
    cta: "Get Started",
    href: "/get-started",
    primary: false,
  },
  {
    tag: "AUTOMATION ENGINE",
    title: "Rules, Alerts & Webhooks",
    description:
      "Automate hardware responses and team notifications whenever sensor metrics cross your configured thresholds.",
    features: [
      "Dynamic threshold rules & cooldowns",
      "Email & mobile alert dispatch",
      "Automated downlink device commands",
      "Outgoing HTTP webhooks & audit logs",
    ],
    cta: "Explore Docs",
    href: "/documentation",
    primary: false,
  },
  {
    tag: "ENTERPRISE CONSOLE",
    title: "ThingsNXT Admin Suite",
    description:
      "Centralized operations portal for managing tenant workspaces, storage quotas, branding logos, and user sessions.",
    features: [
      "Workspace branding & storage quotas",
      "Team invitations & role permissions",
      "Session revocation & security rules",
      "Kafka & InfluxDB health monitoring",
    ],
    cta: "Contact Sales",
    href: "/contact",
    primary: false,
  },
  {
    tag: "DEVELOPER TOOLING",
    title: "SDKs & Protocol Bridges",
    description:
      "Ready-to-run Arduino, ESP32, Python, and cURL clients built directly into every device detail view.",
    features: [
      "Copy-paste ESP32 MQTT & HTTP sketches",
      "Python paho-mqtt & requests clients",
      "Standardized TelemetryData JSON schema",
      "24/7 engineering & community support",
    ],
    cta: "Get Support",
    href: "/support",
    primary: false,
  },
];

export default function ProductsPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container">
          <div className="page-hero-content">
            <h1>Hardware, Cloud &amp; Mobile Ecosystem</h1>
            <p>
              End-to-end IoT infrastructure connecting ESP32 edge hardware, real-time cloud
              telemetry software, and the ThingsNXT mobile app.
            </p>
          </div>
        </div>
      </section>

      <section className="products">
        <div className="container">
          <div className="products-grid">
            {PRODUCTS.map((product) => (
              <div key={product.title} className="product-card">
                <span
                  style={{
                    display: "inline-block",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                    letterSpacing: "0.08em",
                    color: "var(--primary-color)",
                    marginBottom: "0.75rem",
                  }}
                >
                  {product.tag}
                </span>
                <h3>{product.title}</h3>
                <p>{product.description}</p>
                <ul>
                  {product.features.map((feat) => (
                    <li key={feat}>{feat}</li>
                  ))}
                </ul>
                <Link
                  href={product.href}
                  className={`btn ${product.primary ? "btn-primary" : "btn-secondary"}`}
                >
                  {product.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
