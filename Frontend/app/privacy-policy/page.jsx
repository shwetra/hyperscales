import Image from 'next/image';
import './policy.css';

export default function PrivacyPolicyPage() {
  return (
    <div className="privacy-page">
      <div className="privacy-banner">
        <img 
          src="/ppo.jpeg" 
          alt="Privacy Policy" 
          className="privacy-banner-image"
        />
        <div className="privacy-banner-overlay">
          <h1>Privacy Policy</h1>
          <p>Hyperscale Relabel Hosting Private Limited</p>
        </div>
      </div>

      <div className="privacy-container">
        <div className="privacy-content">
          <div className="privacy-dates">
            <p><strong>Effective Date:</strong> [28/11/2024]</p>
            <p><strong>Last Updated:</strong> [28/11/2024]</p>
          </div>

          <p className="privacy-intro">
            Hyperscale Relabel Hosting Private Limited ("Company", "we", "us" or "our") respects your privacy and is committed to protecting personal information provided by customers, users, visitors and business partners ("Customer", "you" or "your").
          </p>

          <p className="privacy-intro">
            This Privacy Policy explains how we collect, use, store, protect and disclose information when you access or use our hosting, cloud, VPS, dedicated server, backup, colocation, networking, domain and related services ("Services").
          </p>

          <p className="privacy-intro">
            By accessing or using our Services, you acknowledge that you have read and understood this Privacy Policy.
          </p>

          <div className="privacy-section">
            <h2>1. Company Information</h2>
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
            </div>
          </div>

          <div className="privacy-section">
            <h2>2. Information We Collect</h2>
            <p>Depending on the Services you use, we may collect the following information:</p>
            
            <h3>A. Customer and Account Information</h3>
            <ul>
              <li>Full name</li>
              <li>Company/organisation name</li>
              <li>Email address</li>
              <li>Mobile/telephone number</li>
              <li>Billing and registered address</li>
              <li>GSTIN and applicable tax information</li>
              <li>Account username and related account information</li>
              <li>Information required for customer verification</li>
            </ul>

            <h3>B. Billing and Payment Information</h3>
            <ul>
              <li>We may collect information relating to invoices, payments, transaction references and billing history.</li>
              <li>Payment card, banking or other sensitive payment information may be processed directly by authorised third-party payment gateways. We generally do not store complete payment-card information on our own systems unless legally permitted and necessary.</li>
            </ul>

            <h3>C. Technical Information</h3>
            <p>When you access our website or Services, we may automatically collect information such as:</p>
            <ul>
              <li>IP address</li>
              <li>Browser and device information</li>
              <li>Operating system</li>
              <li>Login records</li>
              <li>Server and network logs</li>
              <li>Access timestamps</li>
              <li>Security and authentication logs</li>
              <li>Usage and performance information</li>
              <li>Cookies and similar technologies</li>
            </ul>

            <h3>D. Hosting and Service Data</h3>
            <ul>
              <li>When you use our hosting, VPS, cloud, dedicated server, backup or related infrastructure, technical data may be processed to provide, maintain, secure and troubleshoot the Services.</li>
              <li>Depending on the Service, this may include server logs, configuration information, network information, resource utilisation information, backup metadata and support-related information.</li>
            </ul>
          </div>

          <div className="privacy-section">
            <h2>3. How We Use Information</h2>
            <p>We may use collected information for the following purposes:</p>
            <ul>
              <li>Creating and managing customer accounts</li>
              <li>Providing and maintaining Services</li>
              <li>Provisioning servers, VPS, cloud and hosting resources</li>
              <li>Processing orders, invoices and payments</li>
              <li>Providing customer and technical support</li>
              <li>Managing backups and restoration requests</li>
              <li>Monitoring system performance and security</li>
              <li>Detecting and preventing fraud, abuse and unauthorised access</li>
              <li>Investigating security incidents</li>
              <li>Communicating service notifications, maintenance notices and support updates</li>
              <li>Complying with applicable legal and regulatory requirements</li>
              <li>Improving our Services, systems and customer experience</li>
              <li>Enforcing our Terms & Conditions and other applicable policies</li>
            </ul>
          </div>

          <div className="privacy-section">
            <h2>4. Legal Basis for Processing</h2>
            <p>We process personal information where reasonably necessary to:</p>
            <ul>
              <li>Perform or administer a contract with you</li>
              <li>Provide requested Services</li>
              <li>Comply with applicable legal obligations</li>
              <li>Protect our systems, customers and network</li>
              <li>Prevent fraud, abuse and security incidents</li>
              <li>Pursue legitimate business purposes where permitted by applicable law</li>
              <li>Obtain consent where consent is required by applicable law</li>
            </ul>
          </div>

          <div className="privacy-section">
            <h2>5. Cookies</h2>
            <p>Our website may use cookies and similar technologies to provide essential functionality, improve website performance, understand usage and maintain security.</p>
            <p>You may configure your browser to refuse or delete cookies. However, disabling certain cookies may affect the functionality of parts of our website or Services.</p>
          </div>

          <div className="privacy-section">
            <h2>6. Sharing and Disclosure of Information</h2>
            <p>We do not sell or rent customer personal information for money.</p>
            <p>We may share information where reasonably necessary with:</p>
            <ul>
              <li>Data-centre and infrastructure providers</li>
              <li>Network and connectivity providers</li>
              <li>Backup and cloud service providers</li>
              <li>Payment gateways and financial service providers</li>
              <li>Software and licensing providers</li>
              <li>Technical and security service providers</li>
              <li>Professional advisers, auditors and consultants</li>
              <li>Government authorities, regulators or law-enforcement agencies where legally required</li>
              <li>Service providers acting on our behalf and subject to appropriate contractual or confidentiality obligations</li>
            </ul>
            <p>We may also disclose information where necessary to protect our legal rights, customers, infrastructure, network or Services.</p>
          </div>

          <div className="privacy-section">
            <h2>7. Customer Content and Hosted Data</h2>
            <p>The Customer remains responsible for the legality, accuracy and security of content and data uploaded, stored or processed through the Services.</p>
            <p>We generally access customer content only when reasonably necessary to:</p>
            <ul>
              <li>Provide or troubleshoot the Services</li>
              <li>Respond to support requests</li>
              <li>Investigate security or abuse incidents</li>
              <li>Perform backup or restoration activities</li>
              <li>Comply with legal or regulatory requirements</li>
              <li>Protect our infrastructure, employees, customers or third parties</li>
            </ul>
            <p>We do not intentionally monitor the content of customer systems for purposes unrelated to providing, securing or legally administering the Services.</p>
          </div>

          <div className="privacy-section">
            <h2>8. Data Security</h2>
            <p>We implement reasonable technical and organisational security measures designed to protect personal information against unauthorised access, disclosure, alteration, loss or destruction.</p>
            <p>Security measures may include access controls, authentication mechanisms, network security, monitoring, logging, backup procedures and administrative controls.</p>
            <p>However, no internet transmission, server or electronic storage system can be guaranteed to be completely secure.</p>
            <p>Customers are responsible for maintaining strong passwords, protecting credentials and implementing appropriate security controls on their own systems.</p>
          </div>

          <div className="privacy-section">
            <h2>9. Data Retention</h2>
            <p>We retain information only for as long as reasonably necessary for the purposes described in this Privacy Policy, including:</p>
            <ul>
              <li>Providing Services</li>
              <li>Maintaining business and financial records</li>
              <li>Resolving disputes</li>
              <li>Preventing fraud and abuse</li>
              <li>Meeting contractual obligations</li>
              <li>Complying with legal, tax and regulatory requirements</li>
            </ul>
            <p>Retention periods may vary depending on the type of information and applicable legal requirements.</p>
            <p>After the applicable retention period, information may be deleted, anonymised or securely disposed of, subject to technical and legal requirements.</p>
          </div>

          <div className="privacy-section">
            <h2>10. Backup and Recovery</h2>
            <p>Where backup services are included in a Customer's Service, backup data may be retained according to the applicable backup plan.</p>
            <p>Unless otherwise specified in the applicable quotation or Service Order, the standard backup retention/recovery period may be up to 7 days.</p>
            <p>Backup availability is subject to the purchased backup service, backup integrity, technical feasibility and applicable Service limitations.</p>
            <p>Customers should maintain independent backups of critical information.</p>
          </div>

          <div className="privacy-section">
            <h2>11. Data Transfers</h2>
            <p>Depending on the infrastructure, service providers and technical architecture used to deliver the Services, information may be processed or stored in India or other jurisdictions.</p>
            <p>Where personal information is transferred or processed outside India, the Company will take reasonable steps to comply with applicable Indian data-protection requirements and applicable contractual or security obligations.</p>
          </div>

          <div className="privacy-section">
            <h2>12. Data Protection and Indian Law</h2>
            <p>The Company intends to comply with applicable Indian laws relating to privacy, information technology, cybersecurity and protection of personal data, including the Digital Personal Data Protection Act, 2023, to the extent applicable to the Company and the relevant processing activity.</p>
            <p>The Customer is responsible for ensuring that any personal data uploaded, stored or processed through the Services is collected and processed lawfully and that the Customer has the necessary rights, permissions and consents.</p>
          </div>

          <div className="privacy-section">
            <h2>13. Customer Rights and Requests</h2>
            <p>Subject to applicable law, customers may contact us regarding requests relating to their personal information, including requests for:</p>
            <ul>
              <li>Access to personal information</li>
              <li>Correction or updating of inaccurate information</li>
              <li>Deletion where legally permissible</li>
              <li>Withdrawal of consent where processing is based on consent</li>
              <li>Information regarding the processing of personal information</li>
              <li>Resolution of privacy-related concerns</li>
            </ul>
            <p>Certain information may need to be retained where required by law, for legitimate business purposes or to establish, exercise or defend legal claims.</p>
          </div>

          <div className="privacy-section">
            <h2>14. Children's Privacy</h2>
            <p>Our Services are intended for businesses, organisations and individuals who are legally capable of entering into applicable agreements.</p>
            <p>We do not knowingly collect personal information from children in violation of applicable law.</p>
          </div>

          <div className="privacy-section">
            <h2>15. Third-Party Websites and Services</h2>
            <p>Our website or Services may contain links to third-party websites, applications, payment gateways or services.</p>
            <p>The Company is not responsible for the privacy practices, security or content of third-party websites or services. Customers should review the privacy policies of such third parties before providing personal information.</p>
          </div>

          <div className="privacy-section">
            <h2>16. Marketing Communications</h2>
            <p>We may send customers service-related communications, including account notices, invoices, maintenance notifications, security alerts and support communications.</p>
            <p>Where legally permitted and subject to applicable consent requirements, we may also send information regarding products, offers or services.</p>
            <p>Customers may request to opt out of non-essential marketing communications. Service and security-related communications may continue where necessary.</p>
          </div>

          <div className="privacy-section">
            <h2>17. Security Incidents and Data Breaches</h2>
            <p>If the Company becomes aware of a security incident involving personal information and applicable law requires notification, we will take reasonable steps to investigate, contain and address the incident and provide notifications to affected parties or authorities as required by applicable law.</p>
          </div>

          <div className="privacy-section">
            <h2>18. Changes to This Privacy Policy</h2>
            <p>We may update this Privacy Policy from time to time to reflect changes in our Services, business practices, technology or applicable laws.</p>
            <p>The updated version will be published on our website with an updated "Last Updated" date.</p>
            <p>Continued use of our Services after the effective date of an updated Privacy Policy may constitute acceptance of the updated policy to the extent permitted by applicable law.</p>
          </div>

          <div className="privacy-section">
            <h2>19. Contact Us</h2>
            <p>For privacy-related questions, requests or complaints, please contact us using the details below:</p>
            <div className="contact-details">
              <p><strong>Hyperscale Relabel Hosting Private Limited</strong></p>
              <p>Registered Office: 30/475-476 F/F, TRILOK PURI, PATPARGANJ VILLAGE, NEW DELHI-110091, INDIA</p>
              <p>Email: <a href="mailto:sales@hyperscales.in">sales@hyperscales.in</a></p>
              <p>Website: <a href="https://www.hyperscales.in/" target="_blank" rel="noopener noreferrer">www.hyperscales.in</a></p>
              <p>Customer Support: <a href="mailto:support@hyperscales.in">support@hyperscales.in</a></p>
            </div>
            <p>Please include sufficient information in your request to allow us to verify your identity and properly respond to your request.</p>
          </div>

          <div className="privacy-company-details">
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
            </div>
          </div>

          <div className="privacy-signature">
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