import Image from 'next/image';
import './policy.css';

export default function TermsPage() {
  return (
    <div className="terms-page">
      <div className="terms-banner">
        <img 
          src="/tmc.jpeg" 
          alt="Terms & Conditions" 
          className="terms-banner-image"
        />
        {/* <div className="terms-banner-overlay">
          <h1>Terms & Conditions</h1>
          <p>Hyperscale Relabel Hosting Private Limited</p>
        </div> */}
      </div>

      <div className="terms-container">
        <div className="terms-content">
          <p className="terms-effective-date">
            <strong>Effective Date:</strong> [28/11/2024]
          </p>

          <p className="terms-intro">
            These Terms & Conditions ("Terms") govern the use of hosting, cloud, VPS, dedicated server, backup, colocation, network and related services ("Services") provided by Hyperscale Relabel Hosting Private Limited ("Company", "we", "us" or "our") to the customer ("Customer", "you" or "your"). By placing an order, making payment, activating or using any Service, the Customer agrees to these Terms.
          </p>

          <div className="terms-section">
            <h2>1. Service & Acceptable Use</h2>
            <p>
              The Customer shall use the Services only for lawful purposes and in accordance with applicable laws of India. Hosting of malware, phishing, spam, illegal content, copyright-infringing material, attacks, fraud, abuse, cryptocurrency-related activities prohibited by law, or any activity that may harm the Company's network or other customers is prohibited.
            </p>
            <p>
              The Company may suspend or terminate Services where required for security, legal compliance or prevention of abuse.
            </p>
          </div>

          <div className="terms-section">
            <h2>2. Customer Responsibility</h2>
            <p>
              The Customer is solely responsible for its websites, applications, operating systems, data, software, credentials, licences and content hosted on the Services.
            </p>
            <p>
              The Customer must maintain secure passwords and access credentials and must promptly notify the Company of any suspected unauthorised access.
            </p>
          </div>

          <div className="terms-section">
            <h2>3. Payment & Suspension</h2>
            <p>
              All charges shall be paid according to the applicable quotation, invoice or order. Applicable taxes, including GST, shall be payable as applicable.
            </p>
            <p>
              The Company may suspend Services for overdue payments after reasonable notice. Reactivation may be subject to payment of outstanding dues and applicable charges.
            </p>
          </div>

          <div className="terms-section">
            <h2>4. Backup & Data Recovery</h2>
            <p>
              Where backup is included in the Customer's selected Service, the Company will maintain backups according to the purchased backup plan. The standard backup retention/recovery period shall be up to 7 days, unless a different retention period is expressly mentioned in the quotation or Service Order.
            </p>
            <p>
              The Customer acknowledges that backup is a risk-mitigation facility and does not constitute a guarantee against data loss. The Customer remains responsible for maintaining independent backups of critical data.
            </p>
            <p>
              Restoration is subject to backup availability, backup integrity, technical feasibility and applicable backup-service limitations.
            </p>
            <p>
              Where backup is not specifically included in the Service Order, the Company shall have no obligation to provide backup or restore services.
            </p>
          </div>

          <div className="terms-section">
            <h2>5. 7-Day Money-Back / Refund Policy</h2>
            <p>
              For eligible new hosting/VPS/cloud services, the Customer may request cancellation and a refund within 7 calendar days from Service activation, provided that the Service has not been materially abused or used for prohibited activities.
            </p>
            <p>
              Refunds shall be calculated after deducting applicable setup fees, domain/third-party charges, consumed resources, taxes where legally non-refundable, payment-gateway charges and other expressly non-refundable charges.
            </p>
            <p>
              Dedicated servers, hardware, colocation, licence fees, professional services, custom configurations and third-party services may be excluded from the 7-day money-back policy where specified in the quotation or Service Order.
            </p>
            <p>
              Refund requests must be submitted through the Company's authorised support/billing channel. Approved refunds shall normally be processed to the original payment method within a reasonable processing period.
            </p>
          </div>

          <div className="terms-section">
            <h2>6. Service Availability</h2>
            <p>
              The Company will use commercially reasonable efforts to maintain Service availability.
            </p>
            <p>
              Scheduled maintenance, emergency maintenance, upstream network failures, data-centre failures, hardware failures, cyberattacks, DDoS attacks, force majeure events and circumstances beyond the Company's reasonable control may affect availability.
            </p>
          </div>

          <div className="terms-section">
            <h2>7. Suspension & Termination</h2>
            <p>
              The Company may suspend or terminate a Service for non-payment, violation of these Terms, illegal activity, security threats, abuse, fraud or governmental/legal requirements.
            </p>
            <p>
              Upon termination, the Customer must settle all outstanding amounts. Data retention after termination shall be subject to the applicable Service policy and backup-retention period.
            </p>
          </div>

          <div className="terms-section">
            <h2>8. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by applicable Indian law, the Company shall not be liable for indirect, incidental, consequential, special or loss-of-profit damages arising from use or inability to use the Services.
            </p>
            <p>
              The Company's aggregate liability shall, to the extent legally permissible, be limited to the fees actually paid by the Customer for the affected Service during the preceding three (3) months.
            </p>
            <p>
              Nothing in these Terms excludes liability that cannot lawfully be excluded or limited.
            </p>
          </div>

          <div className="terms-section">
            <h2>9. Intellectual Property & Confidentiality</h2>
            <p>
              Each party shall retain ownership of its intellectual property. The Customer grants the Company only the limited rights necessary to provide the Services.
            </p>
            <p>
              Both parties shall use reasonable measures to protect confidential information received from the other party.
            </p>
          </div>

          <div className="terms-section">
            <h2>10. Data Protection & Legal Compliance</h2>
            <p>
              The parties shall comply with applicable Indian laws relating to information technology, cybersecurity, privacy and personal data, as applicable to their respective activities.
            </p>
            <p>
              The Customer shall ensure that it has the necessary rights, permissions and lawful basis for any personal data or content processed through the Services.
            </p>
          </div>

          <div className="terms-section">
            <h2>11. Force Majeure</h2>
            <p>
              The Company shall not be responsible for failure or delay caused by events beyond its reasonable control, including natural disasters, fire, flood, war, government action, internet backbone failures, power failures, data-centre incidents, cyberattacks, DDoS attacks, strikes or telecommunications failures.
            </p>
          </div>

          <div className="terms-section">
            <h2>12. Governing Law & Jurisdiction</h2>
            <p>
              These Terms shall be governed by and interpreted in accordance with the laws of India, including applicable provisions of the Indian Contract Act, 1872, the Information Technology Act, 2000, the Digital Personal Data Protection Act, 2023, as applicable, and other applicable laws and regulations.
            </p>
            <p>
              Subject to applicable law, courts having jurisdiction over Noida, Uttar Pradesh, India shall have jurisdiction over disputes arising from these Terms.
            </p>
          </div>

          <div className="terms-section">
            <h2>13. Amendments</h2>
            <p>
              The Company may update these Terms from time to time. Updated Terms shall become applicable from the date notified or published by the Company.
            </p>
            <p>
              Continued use of the Services after such update constitutes acceptance of the revised Terms.
            </p>
          </div>

          <div className="terms-company-details">
            <h2>Company Details</h2>
            <div className="company-info-grid">
              <div className="company-info-item">
                <span className="company-info-label">Company Name</span>
                <span className="company-info-value">Hyperscale Relabel Hosting Private Limited</span>
              </div>
              <div className="company-info-item">
                <span className="company-info-label">CIN</span>
                <span className="company-info-value">U63111DL2024PTC439376</span>
              </div>
              <div className="company-info-item">
                <span className="company-info-label">GSTIN</span>
                <span className="company-info-value">07AAHCH6354G1ZH</span>
              </div>
              <div className="company-info-item">
                <span className="company-info-label">Registered Office</span>
                <span className="company-info-value">30/475-476 F/F, TRILOK PURI, PATPARGANJ VILLAGE, NEW DELHI-110091, INDIA</span>
              </div>
              <div className="company-info-item">
                <span className="company-info-label">Corporate/Correspondence Address</span>
                <span className="company-info-value">A100, A Block, Sector 58, Noida, Uttar Pradesh 201309</span>
              </div>
              <div className="company-info-item">
                <span className="company-info-label">Email</span>
                <span className="company-info-value">
                  <a href="mailto:sales@hyperscales.in">sales@hyperscales.in</a>
                </span>
              </div>
              <div className="company-info-item">
                <span className="company-info-label">Website</span>
                <span className="company-info-value">
                  <a href="https://www.hyperscales.in/" target="_blank" rel="noopener noreferrer">www.hyperscales.in</a>
                </span>
              </div>
              <div className="company-info-item">
                <span className="company-info-label">Customer Support</span>
                <span className="company-info-value">
                  <a href="mailto:support@hyperscales.in">support@hyperscales.in</a>
                </span>
              </div>
              <div className="company-info-item">
                <span className="company-info-label">Billing/Accounts</span>
                <span className="company-info-value">
                  <a href="mailto:accounts@hyperscales.in">accounts@hyperscales.in</a>
                </span>
              </div>
            </div>
          </div>

          <div className="terms-signature">
            <div className="signature-block">
              <p className="signature-name">Vijay Rajput</p>
              <p className="signature-title">Director | Hyperscale</p>
              <p className="signature-contact">
                <a href="tel:+919999273043">📞 +91 99992 73043</a>
              </p>
              <p className="signature-contact">
                <a href="mailto:vijay@hyperscales.in">✉️ vijay@hyperscales.in</a>
              </p>
              <p className="signature-contact">
                <a href="https://www.hyperscales.in/" target="_blank" rel="noopener noreferrer">🌐 www.hyperscales.in</a>
              </p>
              <p className="signature-contact">📍 Noida 59, India</p>
              <p className="signature-tagline">Hyperscale — Your Trusted Cloud.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}