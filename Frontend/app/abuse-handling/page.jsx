"use client";

import "bootstrap/dist/css/bootstrap.min.css";
import ServiceBanner from "../../Components/ServiceBanner";
import {
  FaShieldAlt,
  FaFlag,
  FaListOl,
  FaExclamationTriangle,
  FaGavel,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCheckCircle,
  FaBalanceScale,
} from "react-icons/fa";
import "./AbusePolicyPage.css";

export default function AbusePolicyPage() {
  return (
    <>
      {/* <ServiceBanner /> */}

      <main className="abuse-policy-page">
        <div className="container py-5">

          {/* ---------- Header ---------- */}
          <header className="abuse-header text-center mb-5">
            <span className="badge bg-danger bg-opacity-10 text-danger px-4 py-2 rounded-pill mb-3">
              <FaShieldAlt className="me-2" /> Compliance &amp; Trust
            </span>
            <h1 className="abuse-title">
              Abuse and <span className="abuse-gradient">Illegal Content</span>{" "}
              Handling Policy
            </h1>
            <p className="abuse-lead">
              Each Hyperscale Sales Entity promotes a high level of responsible
              behavior in connection with the use of its services and respects the
              rights of others. We require users of Hyperscale services to do the
              same. To ensure effective enforcement of rights, each Hyperscale
              Sales Entity has adopted an abuse and illegal content handling policy.
            </p>
          </header>

          {/* ---------- Reporting Abuse ---------- */}
          <section className="abuse-section">
            <h2 className="abuse-h2">
              <FaFlag className="me-2" /> Reporting Abuse
            </h2>
            <p>
              If you believe that Hyperscale services are being used in violation
              of the Hyperscale Policies or any applicable law, or if your content
              is being used in a manner that infringes upon your rights, you can
              submit an abuse or illegal content notification to the relevant
              Hyperscale Sales Entity. The procedure for submitting notifications
              is outlined below.
            </p>
          </section>

          {/* ---------- Notification Requirements ---------- */}
          <section className="abuse-section">
            <h2 className="abuse-h2">
              <FaListOl className="me-2" /> Notification Requirements
            </h2>
            <ul className="abuse-checklist">
              {[
                "Submit the notification in plain text.",
                "Use the English language for your notification.",
                "Send the abuse notification to the correct Hyperscale Sales Entity.",
                "Include your name, address, telephone number, and email address.",
                "Reference a static URL where the content is located or the conduct occurred.",
                "Only include one IP address per notification.",
                "Provide a description of the content or conduct you are reporting and why it violates your rights or applicable law.",
              ].map((item, i) => (
                <li key={i}>
                  <FaCheckCircle className="abuse-check-icon" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* ---------- Special Instructions ---------- */}
          <section className="abuse-section">
            <h2 className="abuse-h2">
              <FaExclamationTriangle className="me-2" /> Special Instructions for
              Specific Violations
            </h2>
            <div className="abuse-instructions-grid">
              <div className="abuse-instruction-card">
                <h3>Trademark or Copyright Infringement</h3>
                <p>
                  Provide registration details or a description of the
                  copyrighted work, including a link to the work.
                </p>
              </div>
              <div className="abuse-instruction-card">
                <h3>Hacking, DDoS &amp; Malicious Activity</h3>
                <p>
                  Provide detailed logs, IP addresses, and timestamps of the
                  reported activity.
                </p>
              </div>
            </div>
          </section>

          {/* ---------- Prohibited Activities ---------- */}
          <section className="abuse-section">
            <h2 className="abuse-h2">
              <FaGavel className="me-2" /> Prohibited Activities
            </h2>
            <div className="abuse-callout abuse-callout-warn">
              <p className="mb-0">
                Hyperscale services must only be used for <strong>lawful purposes</strong>.
                Any use that breaches Hyperscale's Policies or applicable laws is
                prohibited. For more details, refer to the relevant Hyperscale
                Sales Entity Policies.
              </p>
            </div>
          </section>

          {/* ---------- Process ---------- */}
          <section className="abuse-section">
            <h2 className="abuse-h2">
              <FaBalanceScale className="me-2" /> Abuse and Illegal Content Process
            </h2>
            <p>
              Upon receiving an abuse notification, the Hyperscale Compliance
              department uses an automated <strong>Abuse Prevention Tool</strong> to
              forward your notice to the relevant customer. The notifier and the
              Hyperscale customer can track the status of the notification through
              this tool.
            </p>
          </section>

          {/* ---------- How to Submit ---------- */}
          <section className="abuse-section">
            <h2 className="abuse-h2">
              <FaEnvelope className="me-2" /> How to Submit a Notification
            </h2>
            <p>
              To submit an abuse or illegal content notification, send an email to
              the correct Hyperscale Sales Entity using their designated email
              address for abuse reports.
            </p>

            <div className="abuse-contact-card">
              <div className="abuse-contact-header">
                <FaMapMarkerAlt className="me-2" />
                DMCA notices for Hyperscale USA, Inc.
              </div>
              <div className="abuse-contact-body">
                <p className="abuse-contact-line">
                  <strong>For:</strong> HyperScale USA, Inc. — HyperScale Abuse Desk
                </p>
                <p className="abuse-contact-line">
                  <strong>Address:</strong> HyperScale USA, Inc., 9301 Innovation
                  Dr., Suite 100, Manassas, VA 20110
                </p>
                <p className="abuse-contact-line">
                  <strong>Email:</strong>{" "}
                  <a
                    href="mailto:abusedesk-us@us.HyperScale.com"
                    className="abuse-mail"
                  >
                    abusedesk-us@us.HyperScale.com
                  </a>
                </p>
              </div>
            </div>
          </section>

          {/* ---------- Bottom CTA ---------- */}
          <div className="abuse-cta">
            <h3 className="abuse-cta-title">
              Need to report abuse? We’re here to help.
            </h3>
            <p>
              Our Compliance team reviews every notification and works to resolve
              verified abuse as quickly as possible. Please make sure your
              submission follows the notification requirements above so it can be
              processed without delay.
            </p>
            <a
              href="/contact"
              className="abuse-cta-btn"
            >
              <FaEnvelope className="me-2" /> Contact the Abuse Desk
            </a>
          </div>

        </div>
      </main>
    </>
  );
}