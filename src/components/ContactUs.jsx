"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import {
  HiOutlineMail,
  HiOutlinePhone,
  HiOutlineHome,
  HiOutlineCheckCircle,
} from "react-icons/hi";
import { FiRefreshCw } from "react-icons/fi";

const contactInfo = [
  { title: "Email", value: "hello@devsrank.com", Icon: HiOutlineMail },
  { title: "Contact", value: "+92 (300) 1234 968", Icon: HiOutlinePhone },
  { title: "Address", value: "Faisalabad, Pakistan", Icon: HiOutlineHome },
];

const inputClass =
  "w-full rounded-2xl bg-[#F342341A] px-5 py-4 text-sm font-medium text-white outline-none placeholder:text-white/60 focus:ring-2 focus:ring-[#FF0A45] sm:text-base lg:py-4";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [captcha, setCaptcha] = useState({
    image: "",
    challengeId: "",
  });
  const [captchaAnswer, setCaptchaAnswer] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isRefreshingCaptcha, setIsRefreshingCaptcha] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const refreshCaptcha = useCallback(async (preserveStatus = false) => {
    setCaptchaAnswer("");
    if (!preserveStatus) setStatus({ type: "", message: "" });
    setIsRefreshingCaptcha(true);

    try {
      const response = await fetch("/api/captcha", { cache: "no-store" });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to load CAPTCHA.");
      }

      setCaptcha(data);
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    } finally {
      setIsRefreshingCaptcha(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void refreshCaptcha();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [refreshCaptcha]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isFormComplete) return;

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          captchaAnswer,
          challengeId: captcha.challengeId,
        }),
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Unable to send your message.");
      }

      setIsSubmitted(true);
    } catch (error) {
      setStatus({ type: "error", message: error.message });
      await refreshCaptcha(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isFormComplete =
    Object.values(formData).every((value) => value.trim()) &&
    captchaAnswer.trim().length === 6 &&
    Boolean(captcha.challengeId);

  return (
    <section className="pt-16 sm:pt-18 lg:pt-26">
      <div className="mycontainer">
        {/* Heading */}
        <div className="mx-auto mb-10 max-w-4xl text-center">
          <h2 className="text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
            Contact Us
          </h2>
          <p className="mt-2 text-base font-medium leading-relaxed text-white sm:text-lg lg:text-xl lg:leading-9">
            We are committed to processing the information in order to contact
            you and talk about your project.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2 ">
          {/* Left: Reach Us */}
          <div>
            <h3 className="mb-5 text-2xl font-bold text-white sm:text-3xl">
              Reach Us
            </h3>

            <div className="flex flex-col gap-4">
              {contactInfo.map(({ title, value, Icon }) => (
                <div
                  key={title}
                  className="flex items-center gap-4 rounded-2xl bg-[#0D0D0D] sm:gap-5 p-4"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#3C0811] text-[#FF003C]">
                    <Icon className="text-2xl sm:text-2xl" />
                  </div>

                  <div className="min-w-0">
                    <h4 className="text-xl font-bold text-white sm:text-2xl">
                      {title}
                    </h4>
                    <p className="mt-1 break-words text-base text-white sm:text-lg">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Form */}
          {isSubmitted ? (
            <div
              role="status"
              className="flex min-h-[360px] flex-col items-center justify-center rounded-2xl border border-[#FF003C]/25 bg-[#0D0D0D] px-6 py-10 text-center sm:px-10"
            >
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#052E16] text-[#4ADE80]">
                <HiOutlineCheckCircle className="text-4xl" />
              </div>
              <h3 className="text-2xl font-bold text-white sm:text-3xl">
                Message sent successfully!
              </h3>
              <p className="mt-3 max-w-md text-base leading-relaxed text-white/70 sm:text-lg">
                Thank you for contacting CARIX. We have received your message
                and will get back to you as soon as possible.
              </p>
            </div>
          ) : (
          <form onSubmit={handleSubmit} className="contact-form flex flex-col gap-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="First Name"
                className={inputClass}
                required
              />
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Last Name"
                className={inputClass}
                required
              />
            </div>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className={inputClass}
              required
            />

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Phone Number"
                className={inputClass}
                required
              />
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject"
                className={inputClass}
                required
              />
            </div>

            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Message"
              rows={4}
              className={`${inputClass} resize-none`}
              required
            />

            <div className="captcha-grid">
              <div className="h-[52px] w-[140px] overflow-hidden rounded-xl border border-white/10 bg-[#08182F] sm:w-[220px]">
                {captcha.image ? (
                  <Image
                    src={captcha.image}
                    alt="Security CAPTCHA"
                    width={220}
                    height={52}
                    unoptimized
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="h-full w-full animate-pulse bg-[#08182F]" />
                )}
              </div>
              <input
                type="text"
                value={captchaAnswer}
                onChange={(e) =>
                  setCaptchaAnswer(
                    e.target.value
                      .replace(/[^a-zA-Z0-9]/g, "")
                      .slice(0, 6)
                  )
                }
                placeholder="Enter 6-character code"
                className="h-[52px] w-full min-w-0 rounded-xl border border-transparent bg-[#F342341A] px-3 text-sm font-medium text-white outline-none placeholder:text-white/50 focus:border-[#FF003C]/60 focus:ring-2 focus:ring-[#FF003C]/20 sm:px-4"
                maxLength={6}
                autoComplete="off"
                required
              />
              <button
                type="button"
                onClick={() => void refreshCaptcha()}
                disabled={isRefreshingCaptcha}
                className="flex h-[52px] w-[44px] cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-[#0D0D0D] text-white transition-all hover:border-[#FF003C] hover:bg-[#FF003C]/10 hover:text-[#FF003C] sm:w-[52px]"
                aria-label="Refresh CAPTCHA"
                title="Refresh CAPTCHA"
              >
                <FiRefreshCw
                  className={`text-lg ${isRefreshingCaptcha ? "motion-safe:animate-spin" : ""}`}
                />
              </button>
            </div>

            {status.message && (
              <p
                role="status"
                className={`text-sm font-medium ${
                  status.type === "success" ? "text-green-400" : "text-red-400"
                }`}
              >
                {status.message}
              </p>
            )}

            <button
              type="submit"
              disabled={!isFormComplete || isSubmitting}
              className="mt-2 w-full cursor-pointer rounded-full bg-gradient-to-r from-[#FF003C] to-[#FF003C] py-4 text-base font-bold uppercase text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 sm:text-md lg:py-3"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>
          )}
        </div>
      </div>
    </section>
  );
}
