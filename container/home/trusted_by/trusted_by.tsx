"use client";
import TrustedBy from "@/container/All-props-comp/trusted_by/trusted_by";

const TrustedByHome = () => {
  const logos = [
    { src: "/lg1.webp", alt: "Berkeley" },
    { src: "/lg2.webp", alt: "Cornell University" },
    { src: "/lg3.webp", alt: "MIT" },
    { src: "/lg4.webp", alt: "Washington University" },
    { src: "/lg5.webp", alt: "Harvard University" }

  ];

  return (
    <TrustedBy
      heading="Trusted By Top Companies"
      logos={logos}
    />
  );
};

export default TrustedByHome;
