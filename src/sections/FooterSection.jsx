import { useState } from "react";
import { useMediaQuery } from "react-responsive";

const FooterSection = () => {
  const [phone, setPhone] = useState("");
  const [confirmation, setConfirmation] = useState("");

  const isMobile = useMediaQuery({
    query: "(max-width: 768px)",
  });

  const handleFooterSubmit = (event) => {
    event.preventDefault();
    if (!phone.trim()) {
      setConfirmation("Please enter your phone number.");
      return;
    }

    setConfirmation(
      `Success! Energy drink landing page request received for ${phone}.`
    );
    setPhone("");
  };

  return (
    <section className="footer-section">
      <img
        src="/images/footer-dip.png"
        alt=""
        className="w-full object-cover -translate-y-1"
      />

      <div className="2xl:h-[110dvh] relative md:pt-[20vh] pt-[10vh]">
        <div className="overflow-hidden z-10">
          <h1 className="general-title text-center text-milk py-5">
            #CHUGRESPONSIBLY
          </h1>
        </div>

        {isMobile ? (
          <img
            src="/images/footer-drink.png"
            className="absolute top-0 object-contain pointer-events-none z-0"
          />
        ) : (
          <video
            src="/videos/splash.mp4"
            autoPlay
            playsInline
            muted
            className="absolute top-0 object-contain mix-blend-lighten pointer-events-none z-0"
          />
        )}

        <div className="flex-center gap-5 relative z-10 md:mt-20 mt-5">
          <div className="social-btn">
            <img src="./images/yt.svg" alt="" />
          </div>
          <div className="social-btn">
            <img src="./images/insta.svg" alt="" />
          </div>
          <div className="social-btn">
            <img src="./images/tiktok.svg" alt="" />
          </div>
        </div>

        <div className="mt-40 md:px-10 px-5 relative z-10 flex gap-10 md:flex-row flex-col justify-between text-milk font-paragraph md:text-lg font-medium">
          <div className="flex items-center md:gap-16 gap-5">
            <div>
              <p>SPYLT Flavors</p>
            </div>
            <div>
              <p>Chug Club</p>
              <p>Student Marketing</p>
              <p>Dairy Dealers</p>
            </div>
            <div>
              <p>Company</p>
              <p>Contacts</p>
              <p>Tasty Talk</p>
            </div>
          </div>

          <div className="md:max-w-lg">
            <p>
              Get Exclusive Early Access and Stay Informed About Product
              Updates, Events, and More!
            </p>
            {confirmation && (
              <p className="mt-3 text-sm md:text-base text-[#F2C94C] font-paragraph">
                {confirmation}
              </p>
            )}
            <form onSubmit={handleFooterSubmit} className="space-y-4 md:mt-10">
              <div className="flex flex-col gap-4">
                <input
                  type="tel"
                  value={phone}
                  onChange={(event) => setPhone(event.target.value)}
                  placeholder="Enter any phone number"
                  className="w-full border-b border-[#999999] bg-transparent py-3 outline-none placeholder:font-sans placeholder:text-[#999999]"
                />
              </div>
              <div className="flex items-center justify-between border-b border-[#D9D9D9] pb-5">
                <p className="text-sm text-[#999999]">
                  Press Enter or click the button to send.
                </p>
                <button
                  type="submit"
                  className="flex items-center justify-center rounded-full bg-[#F2C94C] p-3 text-black hover:bg-[#e5c043]"
                  aria-label="Send subscription request"
                >
                  <img src="/images/arrow.svg" alt="send" className="h-5 w-5" />
                </button>
              </div>
            </form>
          </div>
        </div>

        <div className="copyright-box text-white">
          {/* The final row with copyright and legal links. */}
          <p>
            SPYLT Landing Page in 2026 –<br />
            Developed by UMA MAHESHWARI
          </p>
          <p>SPYLT – Scroll Powered Yielding Landing Technology</p>
          <div className="flex items-center gap-7">
            <p>Privacy Policy</p>
            <p>Terms of Sеrvice</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FooterSection;
