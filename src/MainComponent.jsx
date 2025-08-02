"use client";
import React from "react";

function MainComponent() {
  const [openFAQ, setOpenFAQ] = React.useState(null);

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  // Smooth scroll function
  const smoothScroll = (targetId) => {
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Meta tags for SEO */}
      <head>
        <title>Confidence Building for Grades 3-5 | Scoreazy</title>
        <meta
          name="description"
          content="Build your child's confidence in just 7 days! Interactive microcourse for grades 3-5 focusing on self-expression, classroom participation, and social skills."
        />
        <meta
          name="keywords"
          content="confidence building, kids education, grades 3-5, classroom participation, self-expression"
        />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>

      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-50 animate-slideDown">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-800 hover:scale-105 transition-transform duration-300">
                scor<span className="text-teal-500">eazy</span>
              </h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <button
                onClick={() => smoothScroll("about")}
                className="text-gray-600 hover:text-teal-600 hover:scale-110 transition-all duration-200"
              >
                About
              </button>
              <button
                onClick={() => smoothScroll("benefits")}
                className="text-gray-600 hover:text-teal-600 hover:scale-110 transition-all duration-200"
              >
                Benefits
              </button>
              <button
                onClick={() => smoothScroll("course")}
                className="text-gray-600 hover:text-teal-600 hover:scale-110 transition-all duration-200"
              >
                Course
              </button>
              <button
                onClick={() => smoothScroll("testimonials")}
                className="text-gray-600 hover:text-teal-600 hover:scale-110 transition-all duration-200"
              >
                Reviews
              </button>
              <button
                onClick={() => smoothScroll("faq")}
                className="text-gray-600 hover:text-teal-600 hover:scale-110 transition-all duration-200"
              >
                FAQ
              </button>
            </nav>
            <div className="flex items-center space-x-4">
              <button className="bg-yellow-400 hover:bg-yellow-500 text-gray-800 px-6 py-2 rounded-lg text-sm font-semibold transition-all duration-200 hover:scale-105 hover:shadow-lg">
                Follow Us
              </button>
              <button className="md:hidden text-gray-600 hover:scale-110 transition-transform duration-200">
                <i className="fas fa-bars text-xl"></i>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative px-4 py-16 md:py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6 leading-tight animate-fadeInUp">
                Transform Your Child's Confidence with Interactive Learning
              </h1>
              <p
                className="text-lg md:text-xl text-gray-600 mb-8 animate-fadeInUp"
                style={{ animationDelay: "0.2s" }}
              >
                At Scoreazy, we are on a mission to build confidence in young
                minds. Our 7-day journey harnesses the power of interactive
                activities and proven techniques to help children express
                themselves boldly.
              </p>
              <div
                className="flex flex-col sm:flex-row gap-4 mb-8 animate-fadeInUp"
                style={{ animationDelay: "0.4s" }}
              >
                <button className="bg-teal-500 hover:bg-teal-600 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105">
                  Start Free Trial
                </button>
                <button className="border-2 border-teal-500 text-teal-500 hover:bg-teal-500 hover:text-white font-semibold px-8 py-4 rounded-lg text-lg transition-all duration-300">
                  Learn More
                </button>
              </div>

              {/* Key Features */}
              <div
                className="grid grid-cols-3 gap-6 animate-fadeInUp"
                style={{ animationDelay: "0.6s" }}
              >
                <div className="text-center">
                  <div className="w-12 h-12 bg-teal-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <i className="fas fa-lightbulb text-teal-600 text-xl"></i>
                  </div>
                  <p className="text-sm font-medium text-gray-700">
                    Interactive Learning
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <i className="fas fa-users text-blue-600 text-xl"></i>
                  </div>
                  <p className="text-sm font-medium text-gray-700">
                    Seamless Experience
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <i className="fas fa-star text-purple-600 text-xl"></i>
                  </div>
                  <p className="text-sm font-medium text-gray-700">
                    Empowering Results
                  </p>
                </div>
              </div>
            </div>

            <div
              className="animate-fadeInUp"
              style={{ animationDelay: "0.3s" }}
            >
              <img
                src="https://raw.createusercontent.com/cd9fb1a2-978b-40eb-a8c8-a8937a4b1ba7/"
                alt="Child learning with confidence"
                className="w-full h-auto rounded-lg hover:scale-105 transition-transform duration-300"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="px-4 py-16 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black opacity-95"></div>
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent"></div>
          <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white to-transparent"></div>
        </div>

        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-fadeInUp">
              <img
                src="https://raw.createusercontent.com/3e784571-8c45-453a-8557-428e887351fe/"
                alt="Children learning with confidence and collaboration"
                className="w-full h-auto rounded-2xl shadow-2xl hover:scale-105 transition-transform duration-300"
              />
            </div>

            <div className="text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-6 animate-fadeInUp">
                Our Vision
              </h2>
              <p
                className="text-lg mb-8 opacity-90 animate-fadeInUp"
                style={{ animationDelay: "0.2s" }}
              >
                We envision a world where every child is confident, expressive,
                and empowered. Our vision is to create a global learning
                ecosystem where every student, regardless of their background or
                circumstances, has the opportunity to build confidence and
                achieve their academic goals. We aspire to be the catalyst for a
                brighter and more equitable future through education.
              </p>

              <div
                className="grid grid-cols-3 gap-6 animate-fadeInUp"
                style={{ animationDelay: "0.4s" }}
              >
                <div className="text-center">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <i className="fas fa-users text-white text-xl"></i>
                  </div>
                  <p className="text-sm font-medium">Empowering Students</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <i className="fas fa-chalkboard-teacher text-white text-xl"></i>
                  </div>
                  <p className="text-sm font-medium">Supporting Teachers</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center mb-2 mx-auto">
                    <i className="fas fa-chart-line text-white text-xl"></i>
                  </div>
                  <p className="text-sm font-medium">Enhancing Education</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Scoreazy Section */}
      <section id="benefits" className="px-4 py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4 animate-fadeInUp">
              Why scoreazy?
            </h2>
            <p
              className="text-lg text-gray-600 max-w-3xl mx-auto animate-fadeInUp"
              style={{ animationDelay: "0.2s" }}
            >
              Education is deeply personal, and we understand the unique needs
              and challenges faced by students, teachers, and educational
              institutions. That's why we are committed to:
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fadeInUp">
              <div className="bg-gradient-to-br from-pink-100 to-blue-100 rounded-xl p-6 mb-4">
                <div className="w-16 h-16 bg-yellow-400 rounded-lg flex items-center justify-center mx-auto">
                  <i className="fas fa-rocket text-gray-800 text-2xl"></i>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Innovation
              </h3>
              <p className="text-gray-600 text-sm">
                We are at the forefront of educational technology, leveraging AI
                and data analytics to create a revolutionary learning
                experience.
              </p>
            </div>

            <div
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fadeInUp"
              style={{ animationDelay: "0.1s" }}
            >
              <div className="bg-gradient-to-br from-yellow-100 to-orange-100 rounded-xl p-6 mb-4">
                <div className="w-16 h-16 bg-teal-500 rounded-lg flex items-center justify-center mx-auto">
                  <i className="fas fa-user text-white text-2xl"></i>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Student-Centric
              </h3>
              <p className="text-gray-600 text-sm">
                Our focus is always on the individual student. We believe that
                every student is unique and deserves a personalized approach to
                learning.
              </p>
            </div>

            <div
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fadeInUp"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="bg-gradient-to-br from-green-100 to-teal-100 rounded-xl p-6 mb-4">
                <div className="w-16 h-16 bg-blue-500 rounded-lg flex items-center justify-center mx-auto">
                  <i className="fas fa-chalkboard-teacher text-white text-2xl"></i>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Teacher-Empowerment
              </h3>
              <p className="text-gray-600 text-sm">
                We empower educators with the tools they need to inspire,
                motivate, and educate the next generation.
              </p>
            </div>

            <div
              className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 animate-fadeInUp"
              style={{ animationDelay: "0.3s" }}
            >
              <div className="bg-gradient-to-br from-blue-100 to-purple-100 rounded-xl p-6 mb-4">
                <div className="w-16 h-16 bg-green-500 rounded-lg flex items-center justify-center mx-auto">
                  <i className="fas fa-chart-bar text-white text-2xl"></i>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">
                Data-driven
              </h3>
              <p className="text-gray-600 text-sm">
                We believe in the power of data to transform education. Our
                platform provides actionable insights that drive better
                outcomes.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Outline */}
      <section id="course" className="px-4 py-16 bg-white">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-8 text-center animate-fadeInUp">
            7-Day Course Outline
          </h2>
          <div
            className="flex justify-center mb-12 animate-fadeInUp"
            style={{ animationDelay: "0.2s" }}
          >
            <img
              src="https://raw.createusercontent.com/0c943d37-2d25-4ea4-b862-75dadb5081ba/"
              alt="7-day course timeline"
              className="w-full max-w-2xl h-auto"
            />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-400 animate-fadeInUp hover:scale-105 hover:shadow-lg transition-all duration-300">
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3">
                  <i className="fas fa-lightbulb text-sm"></i>
                </div>
                <h3 className="font-bold text-blue-800">Day 1</h3>
              </div>
              <p className="text-gray-700">Introduction to Confidence</p>
            </div>
            <div
              className="bg-teal-50 p-6 rounded-lg border-l-4 border-teal-400 animate-fadeInUp hover:scale-105 hover:shadow-lg transition-all duration-300"
              style={{ animationDelay: "0.1s" }}
            >
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-teal-500 text-white rounded-full flex items-center justify-center mr-3">
                  <i className="fas fa-theater-masks text-sm"></i>
                </div>
                <h3 className="font-bold text-teal-800">Day 2-4</h3>
              </div>
              <p className="text-gray-700">Roleplay & Interactive Games</p>
            </div>
            <div
              className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-400 animate-fadeInUp hover:scale-105 hover:shadow-lg transition-all duration-300"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center mr-3">
                  <i className="fas fa-comment-dots text-sm"></i>
                </div>
                <h3 className="font-bold text-yellow-800">Day 5-6</h3>
              </div>
              <p className="text-gray-700">Communication Skills Development</p>
            </div>
            <div
              className="bg-green-50 p-6 rounded-lg border-l-4 border-green-400 animate-fadeInUp hover:scale-105 hover:shadow-lg transition-all duration-300"
              style={{ animationDelay: "0.3s" }}
            >
              <div className="flex items-center mb-3">
                <div className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center mr-3">
                  <i className="fas fa-trophy text-sm"></i>
                </div>
                <h3 className="font-bold text-green-800">Day 7</h3>
              </div>
              <p className="text-gray-700">Presentation Day & Celebration</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="px-4 py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-12 text-center animate-fadeInUp">
            What Parents Say
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg animate-slideInLeft hover:scale-105 hover:shadow-xl transition-all duration-300">
              <div className="flex items-center mb-4">
                <img
                  src="https://raw.createusercontent.com/11cbd4f3-9262-49f4-876a-71e6c298a0ca/"
                  alt="Sarah M."
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                />
                <div>
                  <h4 className="font-semibold text-gray-800">Sarah M.</h4>
                  <p className="text-gray-600 text-sm">
                    Parent of Emma, Grade 4
                  </p>
                  <div className="flex text-yellow-400 mt-1">
                    <i className="fas fa-star text-sm"></i>
                    <i className="fas fa-star text-sm"></i>
                    <i className="fas fa-star text-sm"></i>
                    <i className="fas fa-star text-sm"></i>
                    <i className="fas fa-star text-sm"></i>
                  </div>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "My daughter became more confident and expressive after just a
                week! She now raises her hand in class and speaks with such
                clarity."
              </p>
            </div>
            <div
              className="bg-white p-8 rounded-lg shadow-lg animate-slideInRight hover:scale-105 hover:shadow-xl transition-all duration-300"
              style={{ animationDelay: "0.2s" }}
            >
              <div className="flex items-center mb-4">
                <img
                  src="https://raw.createusercontent.com/11cbd4f3-9262-49f4-876a-71e6c298a0ca/"
                  alt="Michael R."
                  className="w-12 h-12 rounded-full mr-4 object-cover"
                />
                <div>
                  <h4 className="font-semibold text-gray-800">Michael R.</h4>
                  <p className="text-gray-600 text-sm">
                    Parent of Alex, Grade 3
                  </p>
                  <div className="flex text-yellow-400 mt-1">
                    <i className="fas fa-star text-sm"></i>
                    <i className="fas fa-star text-sm"></i>
                    <i className="fas fa-star text-sm"></i>
                    <i className="fas fa-star text-sm"></i>
                    <i className="fas fa-star text-sm"></i>
                  </div>
                </div>
              </div>
              <p className="text-gray-700 italic">
                "The transformation was amazing! Alex went from being shy to
                confidently presenting his projects. Scoreazy made all the
                difference."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faq" className="px-4 py-16 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="w-16 h-16 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-4 animate-fadeInUp">
              <i className="fas fa-question-circle text-teal-600 text-2xl"></i>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 animate-fadeInUp">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-4">
            <div className="border border-gray-200 rounded-lg animate-fadeInUp hover:shadow-md transition-all duration-300">
              <button
                onClick={() => toggleFAQ(0)}
                className="w-full flex justify-between items-center p-6 text-left hover:bg-gray-50 transition-colors duration-200"
              >
                <h3 className="text-xl font-semibold text-gray-800">
                  What age group is this course for?
                </h3>
                <i
                  className={`fas fa-chevron-down text-gray-600 transition-transform duration-200 ${
                    openFAQ === 0 ? "rotate-180" : ""
                  }`}
                ></i>
              </button>
              {openFAQ === 0 && (
                <div className="px-6 pb-6 animate-slideDown">
                  <p className="text-gray-600">
                    This microcourse is specifically designed for children in
                    Grades 3–5 (ages 8-11), with age-appropriate activities and
                    content.
                  </p>
                </div>
              )}
            </div>

            <div
              className="border border-gray-200 rounded-lg animate-fadeInUp hover:shadow-md transition-all duration-300"
              style={{ animationDelay: "0.1s" }}
            >
              <button
                onClick={() => toggleFAQ(1)}
                className="w-full flex justify-between items-center p-6 text-left hover:bg-gray-50 transition-colors duration-200"
              >
                <h3 className="text-xl font-semibold text-gray-800">
                  Is it live or recorded sessions?
                </h3>
                <i
                  className={`fas fa-chevron-down text-gray-600 transition-transform duration-200 ${
                    openFAQ === 1 ? "rotate-180" : ""
                  }`}
                ></i>
              </button>
              {openFAQ === 1 && (
                <div className="px-6 pb-6 animate-slideDown">
                  <p className="text-gray-600">
                    We offer both live interactive sessions and recorded
                    materials. Live sessions provide real-time interaction,
                    while recorded content allows flexible learning at your own
                    pace.
                  </p>
                </div>
              )}
            </div>

            <div
              className="border border-gray-200 rounded-lg animate-fadeInUp hover:shadow-md transition-all duration-300"
              style={{ animationDelay: "0.2s" }}
            >
              <button
                onClick={() => toggleFAQ(2)}
                className="w-full flex justify-between items-center p-6 text-left hover:bg-gray-50 transition-colors duration-200"
              >
                <h3 className="text-xl font-semibold text-gray-800">
                  What's your refund policy?
                </h3>
                <i
                  className={`fas fa-chevron-down text-gray-600 transition-transform duration-200 ${
                    openFAQ === 2 ? "rotate-180" : ""
                  }`}
                ></i>
              </button>
              {openFAQ === 2 && (
                <div className="px-6 pb-6 animate-slideDown">
                  <p className="text-gray-600">
                    We offer a 100% satisfaction guarantee. If you're not
                    completely satisfied within the first 3 days, we'll provide
                    a full refund, no questions asked.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Follow Section */}
      <section className="px-4 py-16 bg-yellow-400">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div className="animate-fadeInUp">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Contact</h3>
              <div className="space-y-4">
                <p className="text-gray-800">
                  <strong>Office:</strong> 723, Malco - 1<br />
                  Plot No 26, Ring Rd, Scheme No 94
                  <br />
                  Indore - 452010 (Madhya Pradesh)
                </p>
                <p className="text-gray-800">
                  <strong>General Inquiries:</strong> info@scoreazy.com
                  <br />
                  <strong>Call:</strong> (+91) 9244 107 100
                </p>
              </div>
            </div>

            <div
              className="animate-fadeInUp"
              style={{ animationDelay: "0.2s" }}
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-6">
                Follow Us
              </h3>
              <p className="text-gray-800 mb-6">
                Sign up to get the latest news and updates from SCOREAZY!
              </p>
              <div className="flex space-x-4 mb-6">
                <input
                  type="email"
                  placeholder="Email *"
                  className="flex-1 px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
                <button className="bg-gray-800 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors duration-200">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white px-4 py-8 animate-fadeInUp">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-gray-400 text-sm">
            © 2025 SCOREAZY EDUTECH PVT LTD. All rights reserved.
          </p>
        </div>
      </footer>

      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-20px);
          }
        }

        .animate-fadeInUp {
          animation: fadeInUp 0.8s ease-out forwards;
        }

        .animate-slideInLeft {
          animation: slideInLeft 0.8s ease-out forwards;
        }

        .animate-slideInRight {
          animation: slideInRight 0.8s ease-out forwards;
        }

        .animate-slideDown {
          animation: slideDown 0.3s ease-out forwards;
        }

        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}

export default MainComponent;
