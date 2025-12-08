import React from "react";

const PrivacyPolicy = () => {
    return (
        <div className="max-w-4xl mx-auto px-6 py-10 text-gray-800">
            <h1 className="text-3xl font-bold mb-6 text-blue-600">Privacy Policy</h1>

            <p className="mb-4">
                This Privacy Policy outlines how <strong>BookMyDoc</strong> ("we", "our", "us")
                collects, uses, discloses, and safeguards your information when you use
                our website, mobile application, and related services.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-2">Information We Collect</h2>
            <ul className="list-disc ml-6 mb-4">
                <li>Personal information: Name, email address, phone number, gender, DOB</li>
                <li>Medical preferences and appointment details</li>
                <li>Profile images uploaded by users</li>
                <li>Device and browser information</li>
                <li>Payment details processed securely by third-party gateways</li>
            </ul>

            <h2 className="text-xl font-semibold mt-6 mb-2">How We Use Your Information</h2>
            <ul className="list-disc ml-6 mb-4">
                <li>To manage doctor appointments and medical services</li>
                <li>To maintain user accounts and secure authentication</li>
                <li>To improve user experience and platform performance</li>
                <li>To send important notifications like appointment reminders</li>
                <li>To comply with legal and regulatory requirements</li>
            </ul>

            <h2 className="text-xl font-semibold mt-6 mb-2">Third-Party Services</h2>
            <p className="mb-4">
                We may share limited necessary information with trusted third-party
                providers for services like payment processing, cloud storage, and
                analytics. All partners comply with strong data protection standards.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-2">Data Security</h2>
            <p className="mb-4">
                We use secure encryption, authentication, and monitoring measures to
                protect your data. However, no internet-based service can guarantee
                100% security.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-2">Your Rights</h2>
            <ul className="list-disc ml-6 mb-4">
                <li>Access, update, or delete your personal data</li>
                <li>Withdraw consent for data usage</li>
                <li>Disable marketing communications</li>
            </ul>

            <h2 className="text-xl font-semibold mt-6 mb-2">Children’s Privacy</h2>
            <p className="mb-4">
                We do not knowingly collect personal data from individuals under 18 years
                without parental consent.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-2">Changes to Policy</h2>
            <p className="mb-4">
                We may update this Privacy Policy from time to time. The latest version
                will always be available on our website.
            </p>

            <h2 className="text-xl font-semibold mt-6 mb-2">Contact Us</h2>
            <p className="mb-4">
                For any questions or concerns regarding this Privacy Policy, please
                contact us at:
            </p>
            <p className="font-medium">
                Email: <span className="text-blue-500">deepeshyadav2212@gmail.com</span>
            </p>
        </div>
    );
};

export default PrivacyPolicy;
