"use client";

import { useEffect, useState } from "react";

import toast from "react-hot-toast";

import { MdEmail, MdPhone, MdLocationOn, MdAccessTime } from "react-icons/md";

import { FaFacebookF, FaTwitter, FaGithub } from "react-icons/fa";

import { useLanguage } from "@/context/LanguageContext";

import { translateText } from "@/utils/translateText";

export default function ContactPage() {
  const { language } = useLanguage();

  const [t, setT] = useState<any>({});

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  useEffect(() => {
    async function loadTranslations() {
      setT({
        contact: await translateText("Contact Us", language),

        heroDesc: await translateText(
          "Have questions, suggestions or partnership ideas? We'd love to hear from you.",
          language,
        ),

        getInTouch: await translateText("Get In Touch", language),

        getInTouchDesc: await translateText(
          "Reach out to the NagarConnect team for support, feedback or collaboration.",
          language,
        ),

        emailAddress: await translateText("Email Address", language),

        phoneNumber: await translateText("Phone Number", language),

        officeLocation: await translateText("Office Location", language),

        workingHours: await translateText("Working Hours", language),

        sundayFriday: await translateText("Sunday - Friday", language),

        followUs: await translateText("Follow Us", language),

        sendMessage: await translateText("Send Message", language),

        sendMessageDesc: await translateText(
          "Fill out the form below and our team will contact you soon.",
          language,
        ),

        fullName: await translateText("Full Name", language),

        enterName: await translateText("Enter your name", language),

        enterEmail: await translateText("Enter your email", language),

        subject: await translateText("Subject", language),

        enterSubject: await translateText("Enter subject", language),

        message: await translateText("Message", language),

        writeMessage: await translateText("Write your message...", language),

        sendBtn: await translateText("Send Message", language),

        success: await translateText("Message sent successfully", language),

        nameRequired: await translateText("Full name is required", language),

        emailRequired: await translateText(
          "Email address is required",
          language,
        ),

        subjectRequired: await translateText("Subject is required", language),

        messageRequired: await translateText("Message is required", language),
      });
    }

    loadTranslations();
  }, [language]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newErrors = {
      name: "",
      email: "",
      subject: "",
      message: "",
    };

    let hasError = false;

    if (!formData.name.trim()) {
      newErrors.name = t.nameRequired;
      hasError = true;
    }

    if (!formData.email.trim()) {
      newErrors.email = t.emailRequired;
      hasError = true;
    }

    if (!formData.subject.trim()) {
      newErrors.subject = t.subjectRequired;
      hasError = true;
    }

    if (!formData.message.trim()) {
      newErrors.message = t.messageRequired;
      hasError = true;
    }

    setErrors(newErrors);

    if (hasError) return;

    toast.success(t.success);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="bg-bluePale dark:bg-[#0f172a] min-h-screen transition-colors">
      {/* HERO */}

      <section className="bg-navyDark dark:bg-[#111827] text-white transition-colors">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 text-center">
          <h1 className="text-3xl sm:text-5xl font-bold mb-5">{t.contact}</h1>

          <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-lg leading-relaxed">
            {t.heroDesc}
          </p>
        </div>
      </section>

      {/* CONTACT */}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* LEFT */}

          <div className="space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-textDark dark:text-white mb-3">
                {t.getInTouch}
              </h2>

              <p className="text-textMuted dark:text-gray-300 leading-relaxed text-sm sm:text-base">
                {t.getInTouchDesc}
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  icon: <MdEmail size={24} />,
                  title: t.emailAddress,
                  lines: ["support@nagarconnect.com", "info@nagarconnect.com"],
                },

                {
                  icon: <MdPhone size={24} />,
                  title: t.phoneNumber,
                  lines: ["+977 98XXXXXXXX"],
                },

                {
                  icon: <MdLocationOn size={24} />,
                  title: t.officeLocation,
                  lines: ["Kathmandu, Nepal"],
                },

                {
                  icon: <MdAccessTime size={24} />,
                  title: t.workingHours,
                  lines: [t.sundayFriday, "9:00 AM - 6:00 PM"],
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-white dark:bg-[#1f2937] border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm p-5 flex items-start gap-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-navyDark/10 dark:bg-white/10 flex items-center justify-center text-navyMid flex-shrink-0">
                    {item.icon}
                  </div>

                  <div>
                    <h3 className="font-semibold text-textDark dark:text-white mb-1">
                      {item.title}
                    </h3>

                    {item.lines.map((line, idx) => (
                      <p
                        key={idx}
                        className="text-sm text-textMuted dark:text-gray-300"
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* SOCIAL */}

            <div>
              <h3 className="font-semibold text-textDark dark:text-white mb-4">
                {t.followUs}
              </h3>

              <div className="flex items-center gap-4 flex-wrap">
                {[FaFacebookF, FaTwitter, FaGithub].map((Icon, i) => (
                  <button
                    key={i}
                    className="w-11 h-11 rounded-xl bg-white dark:bg-[#1f2937] border border-gray-200 dark:border-gray-700 shadow-sm flex items-center justify-center text-textDark dark:text-white hover:bg-navyDark hover:text-white transition"
                  >
                    <Icon size={18} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT */}

          <div className="bg-white dark:bg-[#1f2937] border border-gray-200 dark:border-gray-700 rounded-3xl shadow-sm p-5 sm:p-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-textDark dark:text-white mb-2">
                {t.sendMessage}
              </h2>

              <p className="text-sm text-textMuted dark:text-gray-300">
                {t.sendMessageDesc}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* NAME */}

                <div>
                  <label className="text-sm font-medium text-textDark dark:text-white block mb-2">
                    {t.fullName}
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t.enterName}
                    className={`w-full px-4 py-3 rounded-xl border text-sm bg-white dark:bg-[#111827] text-textDark dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 ${
                      errors.name
                        ? "border-red-500 focus:ring-red-200"
                        : "border-gray-200 dark:border-gray-700 focus:ring-navyMid"
                    }`}
                  />

                  {errors.name && (
                    <p className="text-red-500 text-xs mt-1">{errors.name}</p>
                  )}
                </div>

                {/* EMAIL */}

                <div>
                  <label className="text-sm font-medium text-textDark dark:text-white block mb-2">
                    {t.emailAddress}
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t.enterEmail}
                    className={`w-full px-4 py-3 rounded-xl border text-sm bg-white dark:bg-[#111827] text-textDark dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 ${
                      errors.email
                        ? "border-red-500 focus:ring-red-200"
                        : "border-gray-200 dark:border-gray-700 focus:ring-navyMid"
                    }`}
                  />

                  {errors.email && (
                    <p className="text-red-500 text-xs mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              {/* SUBJECT */}

              <div>
                <label className="text-sm font-medium text-textDark dark:text-white block mb-2">
                  {t.subject}
                </label>

                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder={t.enterSubject}
                  className={`w-full px-4 py-3 rounded-xl border text-sm bg-white dark:bg-[#111827] text-textDark dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 ${
                    errors.subject
                      ? "border-red-500 focus:ring-red-200"
                      : "border-gray-200 dark:border-gray-700 focus:ring-navyMid"
                  }`}
                />

                {errors.subject && (
                  <p className="text-red-500 text-xs mt-1">{errors.subject}</p>
                )}
              </div>

              {/* MESSAGE */}

              <div>
                <label className="text-sm font-medium text-textDark dark:text-white block mb-2">
                  {t.message}
                </label>

                <textarea
                  rows={6}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder={t.writeMessage}
                  className={`w-full px-4 py-3 rounded-xl border text-sm resize-none bg-white dark:bg-[#111827] text-textDark dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 focus:outline-none focus:ring-2 ${
                    errors.message
                      ? "border-red-500 focus:ring-red-200"
                      : "border-gray-200 dark:border-gray-700 focus:ring-navyMid"
                  }`}
                />

                {errors.message && (
                  <p className="text-red-500 text-xs mt-1">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-navyDark dark:bg-navyMid text-white py-3 rounded-xl font-semibold hover:opacity-90 transition"
              >
                {t.sendBtn}
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* MAP */}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="bg-white dark:bg-[#1f2937] rounded-3xl overflow-hidden border border-gray-200 dark:border-gray-700 shadow-sm">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3356.9365485102935!2d85.34802067525449!3d27.72712807617118!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1900666d23f5%3A0x48b695a5fdc0d6df!2sSattale!5e1!3m2!1sen!2snp!4v1778143949791!5m2!1sen!2snp"
            width="100%"
            height="350"
            loading="lazy"
            className="border-0"
          />
        </div>
      </section>
    </div>
  );
}
