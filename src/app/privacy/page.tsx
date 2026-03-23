export const metadata = {
  title: "Privacy Policy — Moodify",
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background py-16 px-6">
      <div className="max-w-3xl mx-auto prose prose-invert">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Privacy Policy</h1>
        <p className="text-text-muted text-sm mb-10">Last updated: March 20, 2025</p>

        <Section title="1. Overview">
          <p>
            Moodify (&quot;we&quot;, &quot;our&quot;, &quot;us&quot;) is an AI-powered playlist generator that
            integrates with Spotify. This Privacy Policy explains what data we collect, why we
            collect it, and your rights regarding that data. It applies to all users worldwide,
            including those in the European Union (GDPR), the United States (CCPA/CPRA), and
            Brazil (LGPD).
          </p>
        </Section>

        <Section title="2. Data We Collect">
          <p>When you use Moodify, we collect the following data through Spotify OAuth:</p>
          <ul>
            <li><strong>Spotify user ID</strong> — to identify your account</li>
            <li><strong>Email address</strong> — provided by Spotify upon login</li>
            <li><strong>Display name</strong> — your Spotify display name</li>
            <li><strong>Mood / prompt text</strong> — the description you enter to generate a playlist</li>
            <li><strong>Playlist ID and name</strong> — the Spotify playlist created by Moodify</li>
            <li><strong>Number of tracks found</strong> — metadata about playlist generation</li>
            <li><strong>Timestamp</strong> — date and time of each playlist creation</li>
          </ul>
          <p>We do <strong>not</strong> collect passwords, payment information, or listen history.</p>
        </Section>

        <Section title="3. How We Use Your Data">
          <ul>
            <li>To enforce the playlist creation limit per user</li>
            <li>To improve the quality of AI-generated playlists</li>
            <li>To monitor service usage and prevent abuse</li>
            <li>To communicate with you about the service (if applicable)</li>
          </ul>
          <p>We do <strong>not</strong> sell your data to third parties.</p>
        </Section>

        <Section title="4. Legal Basis for Processing (EU / GDPR)">
          <p>
            For users in the European Economic Area, we process your personal data under the
            following legal bases (Article 6 GDPR):
          </p>
          <ul>
            <li>
              <strong>Contractual necessity</strong> — processing is required to provide the
              Moodify service you requested.
            </li>
            <li>
              <strong>Legitimate interests</strong> — we have a legitimate interest in improving
              our service and preventing abuse, provided these interests are not overridden by
              your rights.
            </li>
            <li>
              <strong>Consent</strong> — by connecting your Spotify account and using Moodify,
              you consent to the collection described in this policy. You may withdraw consent
              at any time by contacting us.
            </li>
          </ul>
        </Section>

        <Section title="5. Your Rights">
          <p>Depending on your location, you have the following rights:</p>
          <h3 className="text-text-primary font-semibold mt-4 mb-2">EU / GDPR (EEA residents)</h3>
          <ul>
            <li>Right to access your personal data</li>
            <li>Right to rectification of inaccurate data</li>
            <li>Right to erasure (&quot;right to be forgotten&quot;)</li>
            <li>Right to restrict or object to processing</li>
            <li>Right to data portability</li>
            <li>Right to lodge a complaint with a supervisory authority</li>
          </ul>
          <h3 className="text-text-primary font-semibold mt-4 mb-2">USA / CCPA (California residents)</h3>
          <ul>
            <li>Right to know what personal information is collected</li>
            <li>Right to delete personal information</li>
            <li>Right to opt out of sale of personal information (we do not sell data)</li>
            <li>Right to non-discrimination for exercising your rights</li>
          </ul>
          <h3 className="text-text-primary font-semibold mt-4 mb-2">Brazil / LGPD</h3>
          <ul>
            <li>Direito de confirmação e acesso aos dados</li>
            <li>Direito de correção de dados incompletos ou incorretos</li>
            <li>Direito de anonimização, bloqueio ou eliminação</li>
            <li>Direito de portabilidade</li>
            <li>Direito de revogação do consentimento</li>
          </ul>
          <p className="mt-4">
            To exercise any of these rights, contact us at{" "}
            <a href="mailto:privacy@moodify.app" className="text-accent-purple-light underline">
              privacy@moodify.app
            </a>
            . We will respond within 30 days.
          </p>
        </Section>

        <Section title="6. Data Retention">
          <p>
            We retain your data for as long as necessary to provide the service and comply with
            legal obligations. You may request deletion of your data at any time by contacting us.
            Upon request, we will delete your personal data within 30 days, unless retention is
            required by law.
          </p>
        </Section>

        <Section title="7. Third-Party Services">
          <p>Moodify uses the following third-party services:</p>
          <ul>
            <li>
              <strong>Spotify</strong> — for authentication and playlist creation. Governed by{" "}
              <a
                href="https://www.spotify.com/legal/privacy-policy/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-purple-light underline"
              >
                Spotify&apos;s Privacy Policy
              </a>
              .
            </li>
            <li>
              <strong>Anthropic (Claude AI)</strong> — processes your mood description to
              generate track recommendations. No personally identifiable information is sent to
              Anthropic — only the mood text you provide. Governed by{" "}
              <a
                href="https://www.anthropic.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-purple-light underline"
              >
                Anthropic&apos;s Privacy Policy
              </a>
              .
            </li>
            <li>
              <strong>Supabase</strong> — our database provider, hosted on AWS infrastructure.
              Data is stored in the region closest to our server. Governed by{" "}
              <a
                href="https://supabase.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-accent-purple-light underline"
              >
                Supabase&apos;s Privacy Policy
              </a>
              .
            </li>
          </ul>
        </Section>

        <Section title="8. Data Security">
          <p>
            We use industry-standard measures to protect your data, including encrypted
            connections (TLS/HTTPS), access controls, and secure storage via Supabase. However,
            no system is 100% secure and we cannot guarantee absolute security.
          </p>
        </Section>

        <Section title="9. Children">
          <p>
            Moodify is not directed at children under 13 (or under 16 in the EU). We do not
            knowingly collect data from minors. If you believe a child has provided us with
            personal data, contact us immediately.
          </p>
        </Section>

        <Section title="10. Changes to This Policy">
          <p>
            We may update this policy from time to time. Changes will be posted on this page
            with an updated date. Continued use of Moodify after changes constitutes acceptance
            of the new policy.
          </p>
        </Section>

        <Section title="11. Contact">
          <p>
            For any privacy-related questions or requests, contact:{" "}
            <a href="mailto:privacy@moodify.app" className="text-accent-purple-light underline">
              privacy@moodify.app
            </a>
          </p>
        </Section>
      </div>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-10">
      <h2 className="text-xl font-semibold text-text-primary mb-4 pb-2 border-b border-white/10">
        {title}
      </h2>
      <div className="text-text-secondary space-y-3 text-sm leading-relaxed">{children}</div>
    </section>
  );
}
