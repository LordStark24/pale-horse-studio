import Banner from "../components/Banner";
import bgimage from "../assets/sabg004.jpg";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Privacy = () => {
  return (
    <>
      <Navbar className={"bg-black"} />
      <Banner bannerImg={bgimage} bannerTitle="PRIVACY POLICY" />
      <div className="flex flex-row flex-wrap justify-center py-10 bg-white">
        <div className="text-center text-wrap w-full text-[#13517D] my-10 flex flex-col justify-center items-center">
          <h1 className="font-bold text-3xl w-2/3">
            Welcome to Stark Agile. We are committed to protecting the privacy
            of our users and customers.
          </h1>
          <p className="text-xl px-36 my-10 w-2/3">
            This Privacy Policy outlines our practices regarding the collection,
            use, and disclosure of personal information provided by users of our
            website.
            <br />
            Protecting individual privacy and keeping personal information
            secure is part of Stark Agile’s commitment to service excellence.
          </p>

          <h1 className="font-bold mb-5 text-3xl w-2/3">
            Information Collection and Use
          </h1>

          <p className="text-xl px-36 mb-10 w-2/3">
            Stark Agile respects the privacy of our clients, customers, and
            employees. We are committed to handling all personal information in
            keeping with the Personal Information Protection and Electronics
            Document Act (PIPEDA), and the ten privacy principles. We enact this
            policy by following our Privacy Practices. <br />
            When you create an account, enroll in a course,use our applications
            such as PSM Test Prep, PSPO Test Prep or hire our services, we may
            collect personal information such as your name, email address, and
            other relevant details. This information is used to manage your
            account, provide course content, issue certifications, and offer
            professional services. We may also use your contact information to
            communicate with you about new courses, services, and promotions.
          </p>

          <h1 className="font-bold mb-5 text-3xl w-2/3">Consent</h1>

          <p className="text-xl px-36 mb-10 w-2/3">
            By using our website or applications(PSM Test Prep, PSPO Test Prep)
            and providing your personal information, you consent to the
            collection, use, and sharing of your information as described in
            this Privacy Policy.
          </p>

          <h1 className="font-bold mb-5 text-3xl w-2/3">
            Information Sharing and Disclosure
          </h1>

          <p className="text-xl px-36 mb-10 w-2/3">
            Your privacy is important to us. We do not sell, trade, or rent your
            personal information to third parties. We may disclose your personal
            information if required by law or if you violate our Terms of
            Service.
          </p>

          <h1 className="font-bold mb-5 text-3xl w-2/3">Data Security</h1>

          <p className="text-xl px-36 mb-10 w-2/3">
            We implement a variety of security measures to maintain the safety
            of your personal information and use third party cloud hosting
            products for the storage and security of your data. However, no
            method of transmission over the Internet or electronic storage is
            100% secure, and we cannot guarantee its absolute security.
          </p>

          <h1 className="font-bold mb-5 text-3xl w-2/3">User Rights</h1>

          <p className="text-xl px-36 mb-10 w-2/3">
            You have the right to access, correct, or delete your personal
            information. You can do this through your account settings or by
            contacting us directly.
          </p>

          <h1 className="font-bold mb-5 text-3xl w-2/3">
            Third-Party Services
          </h1>

          <p className="text-xl px-36 mb-10 w-2/3">
            Our website may contain links to third-party websites or services.
            We are not responsible for the privacy practices of these third
            parties, and we encourage you to read their privacy policies.
          </p>

          <h1 className="font-bold mb-5 text-3xl w-2/3">
            Changes to This Privacy Policy
          </h1>

          <p className="text-xl px-36 mb-10 w-2/3">
            We reserve the right to modify this privacy policy at any time, so
            please review it frequently. Changes and clarifications will take
            effect immediately upon their posting on the website.
          </p>

          <h1 className="font-bold mb-5 text-3xl w-2/3">Contact Us</h1>

          <p className="text-xl px-36 mb-10 w-2/3">
            We welcome your feedback or questions concerning privacy at Stark
            Agile. Please contact us below or direct your enquiries to:
          </p>

          <p className="text-xl px-36 mb-10 w-2/3">
            By using our website, you acknowledge that you have read and
            understand this Privacy Policy.
          </p>
          <h1 className="font-bold mb-5 text-3xl w-2/3">
            privacy@starkagile.com
          </h1>
        </div>
      </div>
      <Footer className={"bg-black"} />
    </>
  );
};

export default Privacy;
