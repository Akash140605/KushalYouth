import React, { useMemo } from "react";
import KushalYouthLogo from "../../../public/logoky.png";
import logo from "../../assets/logo.png";
import Signature1 from "../../assets/sign.png";
import Signature2 from "../../assets/sign.png";
import { QRCodeCanvas } from "qrcode.react";
import clsx from "clsx";

// Format long date
const formatLongDate = (d) => {
  try {
    const asDate = new Date(d);
    if (isNaN(asDate)) return d?.toString?.() || "";
    return asDate.toLocaleDateString(undefined, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return d?.toString?.() || "";
  }
};

// Microtext strip
const MicroText = ({ text }) => {
  const content = new Array(40).fill(text).join(" • ");
  return (
    <div
      style={{
        margin:5,
        fontSize: 8,
        letterSpacing: 1,
        whiteSpace: "nowrap",
        overflow: "hidden",
        maskImage:
          "linear-gradient(to right, transparent 0%, black 10%, black 90%, transparent 100%)",
      }}
      className="text-gray-500"
      aria-hidden
    >
      {content}
    </div>
  );
};

// Ribbon
const Ribbon = ({ organization }) => (
  <div className="absolute top-15 left-1/2 -translate-x-1/2">
    <div
      className="text-white px-6 py-2 rounded-full shadow-md font-extrabold tracking-widest text-sm"
      style={{
        backgroundImage: "linear-gradient(to right, #FACC15, #F97316, #E11D48)",
      }}
    >
      {organization?.toUpperCase()}
    </div>
  </div>
);

// Decorative border
const BorderFrame = () => (
  <svg
    className="absolute inset-0 w-full h-full pointer-events-none"
    viewBox="0 0 100 100"
    preserveAspectRatio="none"
    aria-hidden
  >
    <rect
      x="1.5"
      y="1.5"
      width="97"
      height="97"
      fill="none"
      stroke="#D4AF37"
      strokeWidth="1.5"
    />
    <rect
      x="3.5"
      y="3.5"
      width="93"
      height="93"
      fill="none"
      stroke="#A67C00"
      strokeWidth="0.6"
    />
  </svg>
);

// Signature block
const SignatureBlock = ({ src, label }) => (
  <div className="text-center w-40">
    <img src={src} alt={label} className="w-32 mx-auto" />
    <div className="border-t border-gray-400 mt-2 pt-1 text-sm font-semibold text-gray-800">
      {label}
    </div>
  </div>
);

const Certificate = ({
  name = "Participant",
  event = "Quiz",
  date,
  organization = "Kushal Youth",
  qrValue,
  showWatermark = true,
}) => {
  const longDate = useMemo(() => formatLongDate(date), [date]);

  return (
    <div
      className={clsx(
        "relative bg-white shadow-2xl rounded-[18px] border-[10px] border-[#D4AF37]",
        "w-[1123px] h-[794px]",
        "print:w-[1123px] print:h-[794px]"
      )}
      style={{
        backgroundImage:
          "radial-gradient(rgba(0,0,0,0.04) 1px, transparent 1px), radial-gradient(rgba(0,0,0,0.03) 1px, transparent 1px)",
        backgroundPosition: "0 0, 10px 10px",
        backgroundSize: "20px 20px",
      }}
    >
      <BorderFrame />

      {/* Logos */}
      <div className="absolute top-10 left-8">
        <img
          src={KushalYouthLogo}
          alt="Kushal Youth Logo"
          className="w-24 object-contain"
        />
      </div>
      <div className="absolute top-10 right-8">
        <img src={logo} alt="Right Logo" className="w-24 object-contain" />
      </div>

      {/* Ribbon */}
      <Ribbon organization={organization} />

      {/* Watermark */}
      {showWatermark && (
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
          aria-hidden
        >
          <div
            className="font-black tracking-widest text-center"
            style={{
              fontSize: 90,
              color: "rgba(0,0,0,0.04)",
              transform: "rotate(-18deg)",
            }}
          >
            {organization.toUpperCase()}
          </div>
        </div>
      )}

      {/* Title */}
      <div className="mt-40 text-center">
        <h1
          className="text-5xl font-extrabold tracking-widest bg-clip-text text-transparent"
          style={{
            backgroundImage:
              "linear-gradient(to right, #F59E0B, #EA580C, #BE123C)",
          }}
        >
          CERTIFICATE OF PARTICIPATION
        </h1>
      </div>

      {/* Citation */}
      <div className="text-center mt-8 px-10">
        <p className="text-gray-600 text-lg">
          This certificate is proudly presented to
        </p>
        <div className="mt-3">
          <span className="text-4xl md:text-5xl font-serif font-bold text-indigo-700">
            {name}
          </span>
        </div>
        <p className="text-gray-700 text-lg mt-6">
          for active participation in <b>{event}</b> organized by{" "}
          <b>{organization}</b> on {longDate}.
        </p>
        <p className="text-gray-600 mt-4 text-base">
          Your dedication, knowledge, and spirit of learning have contributed
          to the overall success of this event. We appreciate your effort and
          wish you continued growth and achievement in the future.
        </p>
      </div>

      {/* Footer */}
      <div className="absolute bottom-6 left-0 right-0 px-10">
        <div className="flex items-end justify-between">
          {/* Signatures */}
          <div className="flex items-end gap-8">
            {/* <SignatureBlock src={Signature1} label="Authorized Signatory" />
            <SignatureBlock src={Signature2} label={`Director, ${organization}`} /> */}
          </div>

          {/* QR */}
          <div className="text-right">
            {qrValue && (
              <div className="m-5 ml-auto w-20 h-20 bg-white border border-gray-200 rounded-md flex items-center justify-center">
                <QRCodeCanvas value={qrValue} size={60} />
              </div>
            )}
          </div>
        </div>

        {/* Microtext */}
        <div className="mt-6">
          <MicroText text={`${organization} • Verified Certificate`} />
        </div>
      </div>
    </div>
  );
};

export default Certificate;
