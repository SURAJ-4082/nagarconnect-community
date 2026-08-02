"use client";

import Image from "next/image";

import { useEffect, useState } from "react";

import {
  MdLocationOn,
  MdPeople,
  MdCheckCircle,
  MdSpeed,
  MdSecurity,
  MdNotifications,
} from "react-icons/md";

import {
  FaShieldAlt,
  FaUsers,
  FaClipboardList,
  FaHandshake,
} from "react-icons/fa";

import { useGetAllIssuesQuery } from "@/redux/api/issueApi";

import { useLanguage } from "@/context/LanguageContext";

import { translateText } from "@/utils/translateText";

export default function AboutUs() {
  const { language } = useLanguage();

  const { data, isLoading } = useGetAllIssuesQuery();

  const issues = data?.issues || [];

  const totalIssues = issues.length;

  const resolvedIssues = issues.filter(
    (issue: any) => issue.status?.toLowerCase() === "resolved",
  ).length;

  const totalUsers = new Set(
    issues.map((issue: any) => issue.user?._id).filter(Boolean),
  ).size;

  const totalWards = new Set(
    issues.map((issue: any) => issue.ward).filter(Boolean),
  ).size;

  const [t, setT] = useState<any>({});

  useEffect(() => {
    async function loadTranslations() {
      setT({
        badge: await translateText(
          "NagarConnect — Issue Reporting Platform",
          language,
        ),

        hero1: await translateText("Connecting Citizens with", language),

        hero2: await translateText("Local Government", language),

        heroDesc: await translateText(
          "NagarConnect empowers citizens of Nepal to report civic issues digitally, transparently and efficiently.",
          language,
        ),

        issuesReported: await translateText("Issues Reported", language),

        issuesResolved: await translateText("Issues Resolved", language),

        activeCitizens: await translateText("Active Citizens", language),

        wardsCovered: await translateText("Wards Covered", language),

        mission: await translateText("Our Mission", language),

        missionDesc: await translateText(
          "To bridge the gap between citizens and local governments through digital transparency and accountability.",
          language,
        ),

        vision: await translateText("Our Vision", language),

        visionDesc: await translateText(
          "A Nepal where every citizen has a voice and every issue receives timely resolution.",
          language,
        ),

        howItWorks: await translateText("How It Works", language),

        howDesc: await translateText(
          "Report civic issues in 4 simple steps",
          language,
        ),

        why: await translateText("Why NagarConnect?", language),

        whyDesc: await translateText(
          "Built for citizens, designed for impact",
          language,
        ),

        team: await translateText("Meet the Team", language),

        teamDesc: await translateText(
          "The people building NagarConnect",
          language,
        ),

        cta: await translateText("Ready to Make a Difference?", language),

        ctaDesc: await translateText(
          "Join thousands of citizens already using NagarConnect to improve their communities.",
          language,
        ),

        start: await translateText("Get Started Free", language),

        signin: await translateText("Sign In", language),
      });
    }

    loadTranslations();
  }, [language]);

  const features = [
    {
      icon: <MdSpeed size={24} className="text-navyMid" />,
      title: "Fast Reporting",
      desc: "Submit civic issues in under 2 minutes with photo, location and category.",
    },

    {
      icon: <MdNotifications size={24} className="text-navyMid" />,
      title: "Real-Time Updates",
      desc: "Get instant notifications whenever your issue status changes.",
    },

    {
      icon: <MdSecurity size={24} className="text-navyMid" />,
      title: "Transparent Process",
      desc: "Track every update transparently with audit tracking.",
    },

    {
      icon: <FaHandshake size={22} className="text-navyMid" />,
      title: "Community Driven",
      desc: "Support issues raised by fellow citizens.",
    },

    {
      icon: <MdPeople size={24} className="text-navyMid" />,
      title: "Admin Accountability",
      desc: "Departments are accountable for every assigned issue.",
    },

    {
      icon: <FaShieldAlt size={20} className="text-navyMid" />,
      title: "Secure & Private",
      desc: "Your information stays protected and secure.",
    },
  ];

  const steps = [
    {
      step: "01",
      title: "Create an Account",
      desc: "Register using your email or Google account.",
    },

    {
      step: "02",
      title: "Report an Issue",
      desc: "Upload issue details with photo and location.",
    },

    {
      step: "03",
      title: "Track Progress",
      desc: "Monitor issue progress in real time.",
    },

    {
      step: "04",
      title: "Get Resolved",
      desc: "Receive updates once issue gets resolved.",
    },
  ];

  const team = [
    {
      name: "Suraj Kumar Chaudhary",
      role: "Lead Developer",
      image: "/assets/suraj.png",
      about:
        "Passionate about building impactful civic tech solutions for Nepal.",
    },

    {
      name: "Kunti Sarki",
      role: "Frontend Engineer",
      image: "/assets/kunti.png",
      about: "Dedicated to creating intuitive and user-friendly interfaces.",
    },

    {
      name: "Prerit Dhakal",
      role: "Backend Engineer",
      image: "/assets/prerit.jpg",
      about: "Skilled in building robust and scalable backend systems.",
    },

    {
      name: "Binil Shrestha",
      role: "UI/UX Designer",
      image: "/assets/binil.jpg",
      about: "Creative designer focused on enhancing user experiences.",
    },

    {
      name: "Supriya Tandukar",
      role: "Project Manager",
      image: "/assets/supriya.png",
      about: "Strategic leader driving the success of civic tech initiatives.",
    },
  ];

  const stats = [
    {
      label: t.issuesReported || "Issues Reported",
      value: totalIssues,
      icon: <FaClipboardList size={22} />,
    },

    {
      label: t.issuesResolved || "Issues Resolved",
      value: resolvedIssues,
      icon: <MdCheckCircle size={22} />,
    },

    {
      label: t.activeCitizens || "Active Citizens",
      value: totalUsers,
      icon: <FaUsers size={22} />,
    },

    {
      label: t.wardsCovered || "Wards Covered",
      value: totalWards,
      icon: <MdLocationOn size={22} />,
    },
  ];

  return (
    <div className="bg-bluePale dark:bg-[#0f172a] min-h-screen overflow-hidden transition-colors">
      {/* HERO */}

      <section className="bg-navyDark dark:bg-[#111827] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-xs sm:text-sm mb-6">
            <FaShieldAlt size={13} className="text-greenMain" />

            <span>{t.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold leading-tight mb-5">
            {t.hero1} <span className="text-greenMain">{t.hero2}</span>
          </h1>

          <p className="text-gray-300 text-sm sm:text-lg max-w-2xl mx-auto leading-relaxed">
            {t.heroDesc}
          </p>
        </div>
      </section>

      {/* STATS */}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 -mt-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div
              key={s.label}
              className="bg-white dark:bg-[#1f2937] border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-4 sm:p-5 flex flex-col items-center text-center gap-2"
            >
              <div className="w-10 h-10 rounded-full bg-navyDark/10 dark:bg-white/10 flex items-center justify-center text-navyMid">
                {s.icon}
              </div>

              <p className="text-xl sm:text-2xl font-bold text-navyDark dark:text-white">
                {isLoading ? "..." : `${s.value}+`}
              </p>

              <p className="text-[11px] sm:text-xs text-textMuted dark:text-gray-300">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* MISSION + VISION */}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-[#1f2937] border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm p-6 sm:p-8">
            <div className="w-12 h-12 rounded-xl bg-navyDark flex items-center justify-center mb-4">
              <MdLocationOn size={22} className="text-white" />
            </div>

            <h2 className="text-xl font-bold mb-3 text-textDark dark:text-white">
              {t.mission}
            </h2>

            <p className="text-sm leading-relaxed text-textMuted dark:text-gray-300">
              {t.missionDesc}
            </p>
          </div>

          <div className="bg-navyDark dark:bg-[#111827] rounded-2xl p-6 sm:p-8 text-white">
            <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-4">
              <FaHandshake size={20} className="text-greenMain" />
            </div>

            <h2 className="text-xl font-bold mb-3">{t.vision}</h2>

            <p className="text-gray-300 leading-relaxed text-sm">
              {t.visionDesc}
            </p>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}

      <section className="bg-white dark:bg-[#111827] py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-textDark dark:text-white">
              {t.howItWorks}
            </h2>

            <p className="text-sm mt-2 text-textMuted dark:text-gray-300">
              {t.howDesc}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-navyDark text-white flex items-center justify-center text-xl font-bold mb-4 shadow-md">
                  {s.step}
                </div>

                <h3 className="font-semibold mb-2 text-textDark dark:text-white">
                  {s.title}
                </h3>

                <p className="text-sm leading-relaxed text-textMuted dark:text-gray-300">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-textDark dark:text-white">
            {t.why}
          </h2>

          <p className="text-sm mt-2 text-textMuted dark:text-gray-300">
            {t.whyDesc}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map((f, i) => (
            <div
              key={i}
              className="bg-white dark:bg-[#1f2937] border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm p-6 hover:shadow-md transition"
            >
              <div className="w-10 h-10 rounded-lg bg-navyDark/10 dark:bg-white/10 flex items-center justify-center mb-4">
                {f.icon}
              </div>

              <h3 className="font-semibold mb-2 text-textDark dark:text-white">
                {f.title}
              </h3>

              <p className="text-sm leading-relaxed text-textMuted dark:text-gray-300">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* TEAM */}

      <section className="bg-white dark:bg-[#111827] py-16 overflow-hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-textDark dark:text-white">
              {t.team}
            </h2>

            <p className="text-sm mt-2 text-textMuted dark:text-gray-300">
              {t.teamDesc}
            </p>
          </div>

          <div className="relative overflow-hidden">
            <div className="team-scroll flex gap-5 w-max">
              {[...team, ...team].map((t, index) => (
                <div
                  key={index}
                  className="team-card min-w-[300px] sm:min-w-[360px] bg-bluePale dark:bg-[#1f2937] border border-gray-200 dark:border-gray-700 rounded-2xl shadow-sm p-6 transition duration-300 hover:shadow-lg"
                >
                  <div className="flex items-center gap-4 mb-5">
                    <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border-4 border-white dark:border-gray-700 shadow-md flex-shrink-0">
                      <Image
                        src={t.image}
                        alt={t.name}
                        fill
                        className="object-cover object-top"
                      />
                    </div>

                    <div>
                      <h3 className="text-base sm:text-lg font-semibold text-textDark dark:text-white">
                        {t.name}
                      </h3>

                      <p className="text-sm text-greenMain font-medium">
                        {t.role}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-textMuted dark:text-gray-300">
                    {t.about}
                  </p>
                </div>
              ))}
            </div>

            <style jsx>{`
              @keyframes scrollTeam {
                0% {
                  transform: translateX(0);
                }

                100% {
                  transform: translateX(-50%);
                }
              }

              .team-scroll {
                animation: scrollTeam 30s linear infinite;
              }

              .team-scroll:hover {
                animation-play-state: paused;
              }

              .team-card:hover {
                transform: scale(1.03);
              }
            `}</style>
          </div>
        </div>
      </section>

      {/* CTA */}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-navyDark dark:bg-[#111827] rounded-2xl p-6 sm:p-10 text-center text-white">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">{t.cta}</h2>

          <p className="text-gray-300 text-sm mb-8 max-w-xl mx-auto">
            {t.ctaDesc}
          </p>

          <div className="flex items-center justify-center gap-4 flex-wrap">
            <a
              href="/auth/register"
              className="px-6 py-3 bg-greenMain text-white rounded-xl font-semibold text-sm hover:opacity-90 transition"
            >
              {t.start}
            </a>

            <a
              href="/auth/login"
              className="px-6 py-3 bg-white/10 text-white rounded-xl font-semibold text-sm hover:bg-white/20 transition"
            >
              {t.signin}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
