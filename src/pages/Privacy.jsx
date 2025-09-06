import React from "react";
import { Link } from "react-router-dom";


function Privacy() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800">     

{/* Main Content */}
      <main className="mt-8 flex-1 px-6 md:px-10 lg:px-16 py-12 flex justify-center pt-20 ">
        <div className="w-full max-w-3xl">
          {/* Back to Home */}
          <Link
            to="/"
            className="text-[#1e3a8a]  text-[16px] font-medium flex items-center mb-8 hover:text-blue-500"
          >
            <i className="fas fa-arrow-left mr-2 text-lg" aria-hidden="true" />
            Back to Home
          </Link>

          {/* Title */}
          <h1 className="text-[#1e3a8a] text-[40px] font-bold text-center mb-5">Privacy Policy</h1>
          <p className="text-center text-[#6b7280] text-[18px] mb-10 max-w-2xl mx-auto">
            Your privacy is important to us. This policy explains how we collect,
            use, and protect your information.
          </p>

          {/* Last Updated */}
          <div className="bg-[#fef3c7] border border-[#f59e0b] text-gray-800 rounded-md p-4 mb-12 text-[16px]">
            <span className="font-semibold text-[#92400e]">Last Updated:</span> August 22, 2025
          </div>

          {/* Sections */}
          <section className="space-y-10 text-gray-700 leading-relaxed text-[16px]">
            {/* 1 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">1. Information We Collect</h2>
              <p className="text-gray-500 leading-[1.7] mb-4">We collect information you provide directly to us when you:</p>
              <ul className="list-disc ml-6 mt-3 space-y-1 text-gray-500">
                <li>Sign up for our waitlist through our website</li>
                <li>Contact us through our website</li>
                <li>Subscribe to our newsletter or updates</li>
              </ul>
              <h3 className="font-semibold text-[20px] mt-5 mb-2">Personal Information</h3>
              <p className="text-gray-500">The personal information we collect may include:</p>
              <ul className="list-disc ml-6 mt-3 space-y-1 text-gray-500">
                <li>
                  <strong>Email Address:</strong> To send you updates about our
                  platform launch and insider trading insights
                </li>
                <li>
                  <strong>Portfolio Size Information:</strong> To understand our
                  user base and tailor our services
                </li>
                <li>
                  <strong>Communication Preferences:</strong> To send you relevant
                  information
                </li>
              </ul>
            </div>

            {/* 2 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">2. How We Use Your Information</h2>
              <ul className="list-disc ml-6 space-y-1 text-gray-500">
                <li>Provide you with updates about our platform launch</li>
                <li>Send you insider trading insights and market analysis</li>
                <li>Improve our services and user experience</li>
                <li>Communicate with you about our services</li>
                <li>Comply with legal obligations</li>
              </ul>
            </div>

            {/* 3 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">
                3. Information Sharing and Disclosure
              </h2>
              <p className="text-gray-500">
                We do not sell, trade, or otherwise transfer your personal
                information to third parties without your consent, except in the
                following circumstances:
              </p>
              <ul className="list-disc ml-6 mt-3 space-y-1 text-gray-500">
                <li>
                  <strong>Legal Requirements:</strong> We may disclose information
                  if required by law or to protect our rights and safety
                </li>
                <li>
                  <strong>Business Transfers:</strong> In the event of a merger,
                  acquisition, or sale of assets, your information may be
                  transferred
                </li>
              </ul>
            </div>

            {/* 4 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">4. Data Security</h2>
              <p className="text-gray-500">
                We implement appropriate security measures to protect your
                personal information against unauthorized access, alteration,
                disclosure, or destruction. However, no method of transmission
                over the internet or electronic storage is 100% secure.
              </p>
            </div>

            {/* 5 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">5. Data Retention</h2>
              <p className="text-gray-500">
                We retain your personal information for as long as necessary to
                fulfill the purposes outlined in this privacy policy, unless a
                longer retention period is required or permitted by law.
              </p>
            </div>

            {/* 6 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">6. Your Rights and Choices</h2>
              <p className="text-gray-500">You have the right to:</p>
              <ul className="list-disc ml-6 mt-3 space-y-1 text-gray-500">
                <li>
                  <strong>Access:</strong> Request access to your personal
                  information
                </li>
                <li>
                  <strong>Correction:</strong> Request correction of inaccurate
                  information
                </li>
                <li>
                  <strong>Deletion:</strong> Request deletion of your personal
                  information
                </li>
                <li>
                  <strong>Opt-out:</strong> Unsubscribe from our communications at
                  any time
                </li>
              </ul>
            </div>

            {/* 7 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">
                7. Cookies and Tracking Technologies
              </h2>
              <p className="text-gray-500">
                Our website may use cookies and similar tracking technologies to
                enhance your experience. You can control cookie settings through
                your browser preferences.
              </p>
            </div>

            {/* 8 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">8. Third-Party Links</h2>
              <p className="text-gray-500">
                Our website may contain links to third-party websites. We are not
                responsible for the privacy practices of these external sites. We
                encourage you to review their privacy policies.
              </p>
            </div>

            {/* 9 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">9. Children's Privacy</h2>
              <p className="text-gray-500">
                Our services are not intended for children under 18 years of age.
                We do not knowingly collect personal information from children
                under 18.
              </p>
            </div>

            {/* 10 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">
                10. International Data Transfers
              </h2>
              <p className="text-gray-500">
                Your information may be transferred to and processed in countries
                other than your own. We ensure appropriate safeguards are in place
                to protect your information.
              </p>
            </div>

            {/* 11 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">
                11. Changes to This Privacy Policy
              </h2>
              <p className="text-gray-500 text-[16px]">
                We may update this privacy policy from time to time. We will
                notify you of any material changes by posting the new policy on
                our website and updating the "Last Updated" date.
              </p>
              <div className="bg-[#f8fafc] border-l-4 border-l-[#1e3a8a] rounded-[12px] p-8 mt-5 text-sm ">
                <h3 className="font-bold text-[18.72px] mt-5 mb-4 text-[#1e3a8a]">Contact Us</h3>
                <p className="text-gray-500 text-[16px]">
                  If you have any questions about this privacy policy or our data
                  practices, please contact us:
                </p>
                <ul className="list-disc ml-6 mt-3 space-y-1 text-gray-500 text-[16px]">
                  <li>
                    <strong>Email:</strong> connect@navan.ai
                  </li>
                  <li>
                    <strong>Website:</strong> <Link
                        to="/"
                        className="text-blue-700 hover:underline"
                    >
                        cura8.live
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            {/* 12 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">
                12. Legal Basis for Processing (GDPR)
              </h2>
              <p className="text-gray-500">
                If you are located in the European Economic Area (EEA), our legal
                basis for processing your personal information includes:
              </p>
              <ul className="list-disc ml-6 mt-3 space-y-1 text-gray-500">
                <li>
                  <strong>Consent:</strong> You have given clear consent for us to
                  process your personal data
                </li>
                <li>
                  <strong>Legitimate Interest:</strong> Processing is necessary
                  for our legitimate interests in providing and improving our
                  services
                </li>
                <li>
                  <strong>Contract:</strong> Processing is necessary to fulfill
                  our contractual obligations
                </li>
              </ul>
            </div>

            {/* 13 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">
                13. California Privacy Rights (CCPA)
              </h2>
              <p className="text-gray-500">
                If you are a California resident, you have additional rights under
                the California Consumer Privacy Act (CCPA), including the right to
                know what personal information we collect and how we use it.
              </p>
            </div>
          </section>
        </div>
      </main>

    </div>
  );
}

export default Privacy;
