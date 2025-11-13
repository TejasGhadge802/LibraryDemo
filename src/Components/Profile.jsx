import { useEffect, useRef } from "react";
import { FaBell } from "react-icons/fa";

export default function Profile({ setIsOpen }) {
  const profileImageRef = useRef(null);
  const infoContainerRef = useRef(null);
  const userNameRef = useRef(null);
  const floatingNameRef = useRef(null);
  const floatingBarRef = useRef(null);

  useEffect(() => {
    const profileImage = profileImageRef.current;
    const infoContainer = infoContainerRef.current;
    const userName = userNameRef.current;
    const floatingName = floatingNameRef.current;
    const floatingBar = floatingBarRef.current;

    if (!profileImage || !infoContainer || !userName || !floatingName || !floatingBar) return;

    floatingName.textContent = userName.textContent;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const start = 0;
      const end = 200;
      let progress = (scrollY - start) / (end - start);
      progress = Math.min(Math.max(progress, 0), 1);

      profileImage.style.transform = `translateY(${-200 * progress}px)`;
      profileImage.style.opacity = `${1 - progress}`;
      infoContainer.style.opacity = `${1 - progress}`;

      if (progress < 1) {
        userName.style.opacity = "1";
        floatingBar.style.opacity = "0";
      } else {
        userName.style.opacity = "0";
        floatingBar.style.opacity = "1";
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="flex flex-col items-center gap-7 mb-12 text-center relative">
      {/* Floating Bar */}
      <div
        ref={floatingBarRef}
        className="fixed top-[70px] left-0 w-full flex justify-between items-center px-6 z-11 opacity-0 transition-opacity duration-300"
      >
        <span
          ref={floatingNameRef}
          className="font-bold text-xl text-[#1d1d1d]"
        ></span>

        {/* Bell Icon */}
        <div className="text-2xl text-[#1d1d1d] cursor-pointer hover:text-[#8948E8]">
          <FaBell
            className="cursor-pointer text-yellow-500 m-3"
            size={20}
            onClick={() => setIsOpen(true)}
          />
        </div>
      </div>

      {/* Profile Image */}
      <div
        ref={profileImageRef}
        className="p-[3px] rounded-full shadow-[0_4px_12px_rgba(115,142,241,1)] 
        bg-[rgba(236,115,115,0.29)] transition-all duration-700 ease-in-out"
      >
        <img
          src="/proflie.jpg"
          alt="My Photo"
          className="w-[150px] h-[150px] rounded-full object-cover"
        />
      </div>

      {/* Info Container */}
      <div
        ref={infoContainerRef}
        className="rounded-lg p-2 bg-[#D9DADD] opacity-50 w-3/4 md:w-1/3 lg:w-1/3
        shadow-[0_4px_12px_rgba(25,65,213,1)] flex text-xl transition-all duration-700 
        ease-in-out hover:scale-110 hover:shadow-[#5674FF]"
      >
        <div className="flex flex-col items-start">
          <p>
            Name: <b ref={userNameRef}>User gggg name</b>
          </p>
          <p>
            Program: <b>SYCS/ A</b>
          </p>
          <p>
            Roll no.: <b>22</b>
          </p>
          <p>
            Std Id.: <b>156273738</b>
          </p>
        </div>
      </div>
    </section>
  );
}
