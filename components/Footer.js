'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function Footer() {
  const pathname = usePathname()
  if (['/dashboard', '/login', '/register', '/forgot-password', '/reset-password'].some(p => pathname?.startsWith(p))) {
    return null
  }

  return (
    <footer className="footer">
      <div className="container">
        <div
          className="footer-content"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))',
            gap: '2.25rem',
            marginBottom: '2.5rem',
          }}
        >
          <div className="footer-section">
            <h3>ThingsNXT</h3>
            <p>
              Real-time IoT telemetry, hardware control, and multi-tenant workspace infrastructure for ESP32, edge gateways, web consoles, and mobile apps.
            </p>
            <p style={{ fontSize: '0.82rem', opacity: 0.65, marginBottom: 0 }}>
              MQTT :1883 · HTTP REST · GraphQL · WebSockets
            </p>
          </div>

          <div className="footer-section">
            <h4 style={{ marginBottom: '1rem', fontSize: '0.95rem', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              Platform
            </h4>
            <Link href="/products">Hardware &amp; Software</Link>
            <Link href="/get-started">Get Started</Link>
            <Link href="/login">Web Console Login</Link>
            <Link href="/dashboard">Telemetry Dashboards</Link>
          </div>

          <div className="footer-section">
            <h4 style={{ marginBottom: '1rem', fontSize: '0.95rem', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              Developers
            </h4>
            <Link href="/documentation">Documentation</Link>
            <Link href="/documentation#mqtt-guide">MQTT Protocol Guide</Link>
            <Link href="/documentation#http-rest-guide">HTTP REST Ingest</Link>
            <Link href="/documentation#websocket-streaming">Live WebSockets</Link>
          </div>

          <div className="footer-section">
            <h4 style={{ marginBottom: '1rem', fontSize: '0.95rem', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              Support
            </h4>
            <Link href="/support">Help Center &amp; FAQs</Link>
            <Link href="/contact">Contact Engineering</Link>
            <Link href="/forgot-password">Account Recovery</Link>
            <Link href="/products">Mobile App (Android / iOS)</Link>
          </div>

          <div className="footer-section">
            <h4 style={{ marginBottom: '1rem', fontSize: '0.95rem', fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }}>
              Contact &amp; Ops
            </h4>
            <p>Email: info@thingsnxt.com</p>
            <p>Support: support@thingsnxt.com</p>
            <p>SLA: 99.9% Telemetry Uptime</p>
            <p>Hours: Mon – Fri, 9:00 AM – 6:00 PM IST</p>
          </div>
        </div>

        <div
          className="footer-bottom"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '0.75rem',
            textAlign: 'left',
          }}
        >
          <p style={{ margin: 0 }}>&copy; {new Date().getFullYear()} ThingsNXT IoT Platform. All rights reserved.</p>
          <p style={{ margin: 0, fontSize: '0.82rem' }}>
            Built for ESP32, Edge Gateways, Cloud Telemetry &amp; Mobile Control
          </p>
        </div>
      </div>
    </footer>
  )
}
