import React from "react";
import { Link } from "react-router-dom";


function Terms() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-800">     

{/* Main Content */}
      <main className="mt-8 flex-1 px-6 md:px-10 lg:px-16 py-12 flex justify-center pt-20 ">
        <div className="w-full max-w-3xl">
          {/* Back to Home */}
          <Link
            to="/"
            className="text-[#1e3a8a] text-[16px] font-medium flex items-center mb-8 hover:text-blue-500"
          >
           <i className="fas fa-arrow-left mr-2 text-lg" aria-hidden="true" />
            Back to Home
          </Link>

          {/* Title */}
          <h1 className="text-[#1e3a8a] text-[40px] font-bold text-center mb-5">Terms of Service</h1>
          <p className="text-center text-[#6b7280] text-[18px] mb-10 max-w-2xl mx-auto">
            Please read these terms carefully before using our services.
          </p>

          {/* Last Updated */}
          <div className="bg-[#fef3c7] border border-[#f59e0b] text-gray-800 rounded-md p-4 mb-12 text-[16px]">
            <span className="font-semibold text-[#92400e]">Last Updated:</span> December 16, 2024
          </div>

          {/* Important Notice */}
          <div className="bg-[#fef2f2] border border-[#fecaca] border-l-4 border-l-[#ef4444] rounded-lg p-6 mb-12 text-sm my-8"> 
            <h2 className="font-bold flex items-center mb-4 text-[#dc2626] text-[18.72px]">
              <span className="mr-2 ">⚠️</span> Important Notice
            </h2>
            <p className="mb-2 text-[#991b1b] text-[16px]">
              <strong>Investment Risk Disclaimer:</strong> The information
              provided by cura8.live is for educational and informational purposes
              only. It does not constitute investment advice, financial advice, or
              trading advice. All investments carry risk, and past performance
              does not guarantee future results.
            </p>
            <p className="mb-2 text-[#991b1b] text-[16px]">
              <strong>Regulatory Compliance:</strong> Users are responsible for
              ensuring compliance with all applicable securities laws and
              regulations in their jurisdiction.
            </p>
          </div>

          {/* Sections */}
          <section className="space-y-10 text-gray-700 leading-relaxed text-[16px]">
            {/* 1 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">1. Acceptance of Terms</h2>
              <p className="text-gray-500 leading-[1.7] mb-4">By accessing and using cura8.live ("Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.</p>
            </div>

            {/* 2 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">2. Description of Service</h2>
              <p className="text-gray-500 leading-[1.7] mb-4">cura8.live provides insider trading intelligence and market analysis services, including:</p>
              <ul className="list-disc ml-6 space-y-1 text-gray-500">
                <li>Insider trading data and analysis</li>
                <li>Market insights and alerts</li>
                <li>Portfolio tracking tools</li>
                <li>Portfolio tracking tools</li>
              </ul>
            </div>

            {/* 3 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">
                3. User Eligibility
              </h2>
              <p className="text-gray-500">
                To use our Service, you must:
              </p>
              <ul className="list-disc ml-6 mt-3 space-y-1 text-gray-500">
                <li>Be at least 18 years of age</li>
                <li>Have the legal capacity to enter into binding agreements</li>
                <li>Comply with all applicable laws and regulations</li>
                <li>Provide accurate and complete information</li>
              </ul>
            </div>

            {/* 4 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">4. User Accounts and Registration</h2>
              <p className="text-gray-500">
                When you register for our Service, you agree to:
              </p>
              <ul className="list-disc ml-6 mt-3 space-y-1 text-gray-500">
                <li>Provide accurate, current, and complete information</li>
                <li>Maintain and update your account information</li>
                <li>Keep your account credentials secure</li>
                <li>Accept responsibility for all activities under your account</li>
              </ul>
            </div>

            {/* 5 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">5. Acceptable Use Policy</h2>
              <p className="text-gray-500">
                You agree not to use the Service to:
              </p>
              <ul className="list-disc ml-6 mt-3 space-y-1 text-gray-500">
                <li>Violate any applicable laws or regulations</li>
                <li>Engage in insider trading or market manipulation</li>
                <li>Transmit harmful, offensive, or inappropriate content</li>
                <li>Attempt to gain unauthorized access to our systems</li>
                <li>Interfere with the proper functioning of the Service</li>
                <li>Use the Service for any illegal or unauthorized purpose</li>
              </ul>
            </div>

            {/* 6 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">6. Investment Disclaimer</h2>
              <ul className="list-disc ml-6 mt-3 space-y-1 text-gray-500">
                <li>
                  <strong>No Investment Advice:</strong> The information provided through our Service is for informational purposes only and should not be considered as investment advice, financial advice, or trading advice.
                </li>
                <li>
                  <strong>Risk Disclosure:</strong> All investments involve risk, including the potential loss of principal. Past performance does not guarantee future results. You should carefully consider your investment objectives, risks, and costs before making any investment decisions.
                </li>
                <li>
                  <strong>Professional Advice:</strong> We recommend consulting with qualified financial advisors, accountants, and legal professionals before making investment decisions.
                </li>
              </ul>
            </div>

            {/* 7 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">
                7. Data and Privacy
              </h2>
              <p className="text-gray-500">
                Your privacy is important to us. Our collection and use of personal information is governed by our Privacy Policy, which is incorporated into these Terms by reference.
              </p>
            </div>

            {/* 8 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">8. Intellectual Property Rights</h2>
              <p className="text-gray-500">
                The Service and its original content, features, and functionality are owned by cura8.live and are protected by international copyright, trademark, patent, trade secret, and other intellectual property laws.
              </p>
              <p className="text-gray-500">You may not:</p>
              <ul className="list-disc ml-6 mt-3 space-y-1 text-gray-500">
                <li>Copy, modify, or distribute our content without permission</li>
                <li>Reverse engineer or attempt to extract source code</li>
                <li>Use our trademarks or branding without authorization</li>
              </ul>
            </div>

            {/* 9 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">9. Subscription and Payment Terms</h2>
              <ul className="list-disc ml-6 mt-3 space-y-1 text-gray-500">
                <li>
                  <strong>Fees:</strong> Some features of our Service may require payment. All fees are non-refundable unless otherwise stated.
                </li>
                <li>
                  <strong>Billing:</strong> Payments are processed through secure third-party payment processors. You authorize us to charge your payment method for all fees incurred.
                </li>
                <li>
                  <strong>Cancellation:</strong> You may cancel your subscription at any time through your account settings or by contacting us.
                </li>
              </ul>
            </div>

            {/* 10 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">
                10. Service Availability
              </h2>
              <p className="text-gray-500">
                We strive to maintain high service availability but do not guarantee uninterrupted access. The Service may be temporarily unavailable due to maintenance, updates, or technical issues.
              </p>
            </div>

            {/* 11 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">11. Limitation of Liability</h2>
              <p className="text-gray-500">
                To the maximum extent permitted by law, cura8.live shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to:
              </p>
              <ul className="list-disc ml-6 mt-3 space-y-1 text-gray-500">
                <li>Loss of profits, data, or business opportunities</li>
                <li>Investment losses or missed opportunities</li>
                <li>Damages resulting from the use of our information</li>
                <li>Any other damages arising from your use of the Service</li>
              </ul>
            </div>

            {/* 12 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">12. Indemnification</h2>
              <p className="text-gray-500">
                You agree to indemnify and hold harmless cura8.live, its officers, directors, employees, and agents from any claims, damages, losses, or expenses arising from:
              </p>
              <ul className="list-disc ml-6 mt-3 space-y-1 text-gray-500">
                <li>Your use of the Service</li>
                <li>Your violation of these Terms</li>
                <li>Your violation of any applicable laws or regulations</li>
                <li>Any investment decisions made based on our information</li>
              </ul>
            </div>

            {/* 13 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">13. Termination</h2>
              <p className="text-gray-500">
                We may terminate or suspend your account and access to the Service immediately, without prior notice, for any reason, including breach of these Terms.
              </p>
              <p className="text-gray-500">Upon termination, your right to use the Service will cease immediately, and we may delete your account and data.</p>
            </div>

            {/* 14 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">14. Governing Law</h2>
              <p className="text-gray-500">
                These Terms shall be governed by and construed in accordance with the laws of [Your Jurisdiction], without regard to its conflict of law provisions.
              </p>
            </div>

            {/* 15 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">15. Dispute Resolution</h2>
              <p className="text-gray-500">
                Any disputes arising from these Terms or your use of the Service shall be resolved through binding arbitration in accordance with the rules of [Arbitration Organization].
              </p>
            </div>

            {/* 16 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">16. Changes to Terms</h2>
              <p className="text-gray-500">
                We reserve the right to modify these Terms at any time. We will notify users of material changes by posting the updated Terms on our website and updating the "Last Updated" date.
              </p>
              <p className="text-gray-500">Your continued use of the Service after changes become effective constitutes acceptance of the new Terms.</p>
            </div>

            {/* 17 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">17. Severability</h2>
              <p className="text-gray-500">
                If any provision of these Terms is found to be unenforceable or invalid, that provision will be limited or eliminated to the minimum extent necessary so that the Terms will otherwise remain in full force and effect.
              </p>
            </div>

            {/* 18 */}
            <div>
              <h2 className="border-b-2 border-gray-200 font-bold text-2xl mb-4 pb-2">
                18. Entire Agreement
              </h2>
              <p className="text-gray-500">
                These Terms, together with our Privacy Policy, constitute the entire agreement between you and cura8.live regarding the use of the Service.
              </p>
              <div className="bg-[#f8fafc] border-l-4 border-l-[#1e3a8a] rounded-[12px] p-8 mt-5 text-sm ">
                <h3 className="font-semibold text-[18.72px] mt-5 mb-4 text-[#1e3a8a]">Contact Us</h3>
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
                        className="text-[#1e3a8a] hover:underline"
                    >
                        cura8.live
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </section>
        </div>
      </main>

    </div>
  );
}

export default Terms;

