import Banner from "../components/Banner";
import bgimage from "../assets/sabg004.jpg";
import Footer from "../components/Footer";
import Navbar from "../components/Navbar";

const Terms = () => {
  return (
    <>
      <Navbar className={"bg-black"} />
      <Banner bannerImg={bgimage} bannerTitle="TERMS and CONDITIONS" />
      <div className="flex flex-row flex-wrap justify-center py-10 bg-white">
        <div className="text-center text-wrap w-full text-[#13517D] my-10 flex flex-col justify-center items-center">
          <h1 className="font-bold text-3xl w-2/3">
            Welcome to Stark Agile. The following terms and conditions (the
            "Terms") govern all use of the Stark Agile website and all content,
            services, and products available at or through the website. Our
            Services are offered subject to your acceptance without modification
            of all of the terms and conditions contained herein.
          </h1>

          <h1 className=" font-bold mt-10 mb-5 text-3xl w-2/3">
            Acceptance of Terms
          </h1>

          <p className="text-xl px-36 mb-10 w-2/3">
            By accessing or using any part of our website, you agree to become
            bound by these Terms. If you do not agree to all the terms and
            conditions, then you may not access the website or use any services.
          </p>

          <h1 className="font-bold mb-5 text-3xl w-2/3">Modifications</h1>

          <p className="text-xl px-36 mb-10 w-2/3">
            Stark Agile reserves the right, at its sole discretion, to modify or
            replace any part of these Terms. It is your responsibility to check
            these Terms periodically for changes.
          </p>

          <h1 className="font-bold mb-5 text-3xl w-2/3">
            Account Creation and Responsibility
          </h1>

          <p className="text-xl px-36 mb-10 w-2/3">
            In order to use certain features of the website (e.g., enrolling in
            courses, hiring services), you must create an account and provide
            information about yourself as prompted by the account registration
            form. You are responsible for maintaining the security of your
            account and you are fully responsible for all activities that occur
            under the account.
          </p>

          <h1 className="font-bold mb-5 text-3xl w-2/3">
            Services and Payment
          </h1>

          <p className="text-xl px-36 mb-10 w-2/3">
            Stark Agile offers various educational courses, certifications, and
            professional services. Fees for such offerings are stated on the
            website and must be paid in accordance with the payment terms
            provided.
          </p>

          <h1 className="font-bold mb-5 text-3xl w-2/3">
            Cancellation and Refund Policy
          </h1>

          <p className="text-xl px-36 mb-10 w-2/3">
            As our products are digital, a refund cannot be processed once items
            have been accessed or downloaded. However should we be able to
            verify that purchased items have not been accessed nor downloaded we
            will honour a full refund after a full investigation. Please note,
            if it is determined that there is a pattern of refunds, your account
            wil be cancelled.
          </p>

          <h1 className="font-bold mb-5 text-3xl w-2/3">
            Intellectual Property Rights
          </h1>

          <p className="text-xl px-36 mb-10 w-2/3">
            The content on the website, including text, graphics, images, and
            the trademark, service marks, Certification Badges, Badges and logos
            contained therein, are owned by Stark Agile or its licensors and are
            protected by applicable intellectual property laws.
          </p>

          <h1 className="font-bold mb-5 text-3xl w-2/3">
            Disclaimer of Warranties
          </h1>

          <p className="text-xl px-36 mb-10 w-2/3">
            The website and its content are provided on an "as is" and "as
            available" basis. Stark Agile makes no representations or warranties
            of any kind related to the website or the materials contained on the
            website.
          </p>

          <h1 className="font-bold mb-5 text-3xl w-2/3">
            Limitation of Liability
          </h1>

          <p className="text-xl px-36 mb-10 w-2/3">
            In no event will Stark Agile, or its directors, employees, or agents
            be liable for any damages of any kind arising out of or in
            connection with your use of the website.
          </p>

          <h1 className="font-bold mb-5 text-3xl w-2/3">Governing Law</h1>

          <p className="text-xl px-36 mb-10 w-2/3">
            These Terms shall be governed by and defined following the laws of
            Ontario, Canada. Stark Agile and yourself irrevocably consent that
            the courts of Ontario shall have exclusive jurisdiction to resolve
            any dispute which may arise in connection with these terms.
          </p>

          <h1 className="font-bold mb-5 text-3xl w-2/3">Contact Us</h1>

          <p className="text-xl px-36 mb-10 w-2/3">
            If you have any questions about these Terms, please contact us at:
          </p>

          <h1 className="font-bold mb-5 text-3xl w-2/3">
            inquire@starkagile.com
          </h1>
        </div>
      </div>
      <Footer className={"bg-black"} />
    </>
  );
};

export default Terms;
