import React, { useMemo, useState } from "react";
import {
  Calendar as CalendarIcon,
  Mail,
  Phone,
  CheckCircle,
  Menu,
  X,
  Clock,
  Heart,
  Star,
  ArrowRight,
} from "lucide-react";
import "./App.css";
// NOTE: This component uses Tailwind CSS and lucide-react icons.
// Make sure to install: `npm install lucide-react` and setup Tailwind in your project.

export default function LifeCoachWebsite() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedDate, setSelectedDate] = useState(null); // ISO date 'YYYY-MM-DD'
  const [selectedTime, setSelectedTime] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const timeSlots = ["09:00", "10:30", "12:00", "14:00", "15:30", "17:00"];

  // Helpers for calendar (current month)
  const { year, month, firstDay, daysInMonth } = useMemo(() => {
    const date = new Date();
    const year = date.getFullYear();
    const month = date.getMonth(); // 0-indexed
    const firstDay = new Date(year, month, 1).getDay(); // 0 Sun - 6 Sat
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    return { year, month, firstDay, daysInMonth };
  }, []);

  const formatISO = (y, m, d) => {
    const mm = String(m + 1).padStart(2, "0");
    const dd = String(d).padStart(2, "0");
    return `${y}-${mm}-${dd}`;
  };

  const isDateBooked = (isoDate, time) =>
    bookings.some((b) => b.date === isoDate && b.time === time);

  const handleBooking = () => {
    if (!selectedDate || !selectedTime) return;
    // Avoid double-booking
    if (isDateBooked(selectedDate, selectedTime)) return;
    setBookings((prev) => [
      ...prev,
      { date: selectedDate, time: selectedTime },
    ]);
    setShowConfirmation(true);
    // clear selection after confirmation
    setTimeout(() => {
      setShowConfirmation(false);
      setSelectedDate(null);
      setSelectedTime(null);
    }, 2500);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) return;
    setFormSubmitted(true);
    // In a real app you would POST to a backend. Here we simulate success.
    setTimeout(() => {
      setFormSubmitted(false);
      setContactForm({ name: "", email: "", message: "" });
    }, 2000);
  };

  /* --- Subcomponents --- */
  const Navigation = () => (
    <nav className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Heart className="h-8 w-8 text-purple-600" />
            <span className="ml-2 text-2xl font-bold text-gray-800">
              Sarah Miller
            </span>
          </div>

          <div className="hidden md:flex space-x-8">
            <button
              onClick={() => setCurrentPage("home")}
              className={`${
                currentPage === "home" ? "text-purple-600" : "text-gray-600"
              } hover:text-purple-600 transition`}
            >
              Home
            </button>
            <button
              onClick={() => setCurrentPage("booking")}
              className={`${
                currentPage === "booking" ? "text-purple-600" : "text-gray-600"
              } hover:text-purple-600 transition`}
            >
              Book Session
            </button>
            <button
              onClick={() => setCurrentPage("contact")}
              className={`${
                currentPage === "contact" ? "text-purple-600" : "text-gray-600"
              } hover:text-purple-600 transition`}
            >
              Contact
            </button>
          </div>

          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t">
          <div className="px-4 pt-2 pb-4 space-y-2">
            <button
              onClick={() => {
                setCurrentPage("home");
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2 text-gray-600 hover:text-purple-600"
            >
              Home
            </button>
            <button
              onClick={() => {
                setCurrentPage("booking");
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2 text-gray-600 hover:text-purple-600"
            >
              Book Session
            </button>
            <button
              onClick={() => {
                setCurrentPage("contact");
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2 text-gray-600 hover:text-purple-600"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </nav>
  );

  const HomePage = () => (
    <div className="pt-16">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-purple-600 via-purple-500 to-pink-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Transform Your Life
            </h1>
            <p className="text-xl md:text-2xl mb-8 opacity-90">
              Unlock your potential with personalized life coaching
            </p>
            <button
              onClick={() => setCurrentPage("booking")}
              className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl transition transform hover:scale-105 flex items-center mx-auto"
            >
              Book Your Free Consultation{" "}
              <ArrowRight className="ml-2 h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      {/* About Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold text-gray-800 mb-6">
              Meet Sarah Miller
            </h2>
            <p className="text-lg text-gray-600 mb-4">
              With over 10 years of experience in life coaching and personal
              development, I help individuals discover their true potential and
              create meaningful change in their lives.
            </p>
            <p className="text-lg text-gray-600 mb-6">
              My holistic approach combines proven coaching techniques with
              mindfulness practices to help you achieve your goals and live a
              more fulfilling life.
            </p>
            <div className="space-y-4">
              <div className="flex items-center">
                <CheckCircle className="h-6 w-6 text-purple-600 mr-3" />
                <span className="text-gray-700">
                  Certified Professional Life Coach
                </span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-6 w-6 text-purple-600 mr-3" />
                <span className="text-gray-700">500+ Clients Transformed</span>
              </div>
              <div className="flex items-center">
                <CheckCircle className="h-6 w-6 text-purple-600 mr-3" />
                <span className="text-gray-700">
                  Specializing in Career & Personal Growth
                </span>
              </div>
            </div>
          </div>
          <div className="bg-gradient-to-br from-purple-100 to-pink-100 rounded-2xl p-8 h-96 flex items-center justify-center">
            <div className="text-center">
              <Star className="h-24 w-24 text-purple-600 mx-auto mb-4" />
              <p className="text-gray-600 italic">
                "Sarah changed my life completely!"
              </p>
              <p className="text-sm text-gray-500 mt-2">- Happy Client</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Section */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
            Coaching Packages
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {/* Single Session */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition transform hover:-translate-y-1">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Single Session
              </h3>
              <p className="text-4xl font-bold text-purple-600 mb-6">$150</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-600 mr-2 mt-1" />
                  <span className="text-gray-600">60-minute session</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-600 mr-2 mt-1" />
                  <span className="text-gray-600">
                    Goal setting & action plan
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-600 mr-2 mt-1" />
                  <span className="text-gray-600">
                    Email support for 1 week
                  </span>
                </li>
              </ul>
              <button
                onClick={() => setCurrentPage("booking")}
                className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition"
              >
                Book Now
              </button>
            </div>

            {/* Monthly Package */}
            <div className="bg-gradient-to-br from-purple-600 to-pink-500 rounded-xl shadow-xl p-8 transform scale-105 hover:shadow-2xl transition">
              <div className="bg-yellow-400 text-gray-800 text-xs font-bold px-3 py-1 rounded-full inline-block mb-4">
                MOST POPULAR
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Monthly Package
              </h3>
              <p className="text-4xl font-bold text-white mb-6">$500</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-white mr-2 mt-1" />
                  <span className="text-white">4 sessions per month</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-white mr-2 mt-1" />
                  <span className="text-white">Priority scheduling</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-white mr-2 mt-1" />
                  <span className="text-white">Unlimited email support</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-white mr-2 mt-1" />
                  <span className="text-white">Custom resources & tools</span>
                </li>
              </ul>
              <button
                onClick={() => setCurrentPage("booking")}
                className="w-full bg-white text-purple-600 py-3 rounded-lg hover:shadow-lg transition font-semibold"
              >
                Book Now
              </button>
            </div>

            {/* Transformation Package */}
            <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-2xl transition transform hover:-translate-y-1">
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Transformation
              </h3>
              <p className="text-4xl font-bold text-purple-600 mb-6">$1,200</p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-600 mr-2 mt-1" />
                  <span className="text-gray-600">
                    12-week personalized program
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-600 mr-2 mt-1" />
                  <span className="text-gray-600">
                    Weekly sessions & homework
                  </span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-5 w-5 text-purple-600 mr-2 mt-1" />
                  <span className="text-gray-600">Phone & email support</span>
                </li>
              </ul>
              <button
                onClick={() => setCurrentPage("booking")}
                className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const BookingPage = () => {
    // Build calendar grid for current month
    const weeks = [];
    let dayCounter = 1 - firstDay; // start at the first cell

    while (dayCounter <= daysInMonth) {
      const week = [];
      for (let i = 0; i < 7; i++) {
        if (dayCounter < 1 || dayCounter > daysInMonth) {
          week.push(null);
        } else {
          week.push(dayCounter);
        }
        dayCounter++;
      }
      weeks.push(week);
    }

    return (
      <div className="pt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">
          Reserve a Session
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center mb-4">
                <CalendarIcon className="h-6 w-6 text-purple-600 mr-2" />
                <h3 className="text-lg font-semibold">Select a Date</h3>
              </div>

              <div className="grid grid-cols-7 gap-2 text-center text-sm">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                  <div key={d} className="font-medium text-gray-500 py-1">
                    {d}
                  </div>
                ))}

                {weeks.flat().map((d, idx) => {
                  if (d === null) return <div key={idx} className="py-3" />;
                  const iso = formatISO(year, month, d);
                  return (
                    <button
                      key={iso}
                      onClick={() => {
                        setSelectedDate(iso);
                        setSelectedTime(null);
                      }}
                      className={`py-3 rounded-md ${
                        selectedDate === iso
                          ? "bg-purple-600 text-white"
                          : "hover:bg-purple-50"
                      } transition`}
                    >
                      {d}
                    </button>
                  );
                })}
              </div>

              <div className="mt-6">
                <h4 className="font-semibold mb-2">Choose a time</h4>
                <div className="flex flex-wrap gap-3">
                  {timeSlots.map((t) => {
                    const disabled = selectedDate
                      ? isDateBooked(selectedDate, t)
                      : false;
                    return (
                      <button
                        key={t}
                        disabled={!selectedDate || disabled}
                        onClick={() => setSelectedTime(t)}
                        className={`px-3 py-2 rounded-lg border ${
                          selectedTime === t
                            ? "bg-purple-600 text-white border-transparent"
                            : "hover:bg-gray-100"
                        } ${disabled ? "opacity-40 cursor-not-allowed" : ""}`}
                      >
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4" />
                          <span className="text-sm">{t}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 flex items-center gap-4">
                  <button
                    onClick={handleBooking}
                    disabled={!selectedDate || !selectedTime}
                    className={`px-6 py-3 rounded-lg font-semibold ${
                      selectedDate && selectedTime
                        ? "bg-purple-600 text-white"
                        : "bg-gray-200 text-gray-400 cursor-not-allowed"
                    }`}
                  >
                    Reserve
                  </button>
                  <div>
                    {showConfirmation && (
                      <div className="inline-flex items-center gap-2 text-green-600">
                        <CheckCircle className="h-5 w-5" />
                        <span>Booked!</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Existing bookings overview */}
            <div className="mt-6 bg-white rounded-lg shadow p-6">
              <h4 className="font-semibold mb-4">Upcoming Bookings</h4>
              {bookings.length === 0 ? (
                <p className="text-gray-500">No bookings yet.</p>
              ) : (
                <ul className="space-y-3">
                  {bookings.map((b, i) => (
                    <li
                      key={`${b.date}-${b.time}-${i}`}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <CalendarIcon className="h-5 w-5 text-purple-600" />
                        <div>
                          <div className="font-medium">{b.date}</div>
                          <div className="text-sm text-gray-500">{b.time}</div>
                        </div>
                      </div>
                      <button
                        onClick={() =>
                          setBookings((prev) =>
                            prev.filter((_, idx) => idx !== i)
                          )
                        }
                        className="text-sm text-red-500"
                      >
                        Cancel
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div>
            <div className="bg-white rounded-lg shadow p-6">
              <h4 className="font-semibold mb-3">Quick Info</h4>
              <p className="text-sm text-gray-600 mb-4">
                Sessions are 60 minutes. Choose a date then a time and press
                "Reserve". You will receive a confirmation here. For payment and
                final confirmation we will contact you by email.
              </p>

              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Mail className="h-5 w-5 text-purple-600" />
                  <a
                    className="text-sm text-gray-700"
                    href="mailto:sarah@example.com"
                  >
                    sarah@example.com
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-5 w-5 text-purple-600" />
                  <a className="text-sm text-gray-700" href="tel:+1234567890">
                    +1 234 567 890
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-6 bg-white rounded-lg shadow p-6">
              <h4 className="font-semibold mb-3">How it works</h4>
              <ol className="list-decimal list-inside text-sm text-gray-600 space-y-1">
                <li>Pick a date</li>
                <li>Choose a time</li>
                <li>Reserve (we'll email you to confirm & process payment)</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    );
  };

  const ContactPage = () => (
    <div className="pt-16 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="bg-white rounded-lg shadow p-8">
        <h2 className="text-2xl font-bold mb-4">Contact</h2>
        <p className="text-sm text-gray-600 mb-6">
          Send a message and I'll get back to you within 48 hours.
        </p>

        <form onSubmit={handleContactSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Name
            </label>
            <input
              value={contactForm.name}
              onChange={(e) =>
                setContactForm({ ...contactForm, name: e.target.value })
              }
              className="mt-1 block w-full border rounded-md p-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              value={contactForm.email}
              onChange={(e) =>
                setContactForm({ ...contactForm, email: e.target.value })
              }
              className="mt-1 block w-full border rounded-md p-2"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Message
            </label>
            <textarea
              value={contactForm.message}
              onChange={(e) =>
                setContactForm({ ...contactForm, message: e.target.value })
              }
              rows={5}
              className="mt-1 block w-full border rounded-md p-2"
            />
          </div>

          <div className="flex items-center gap-4">
            <button
              type="submit"
              className={`px-6 py-3 rounded-lg font-semibold ${
                contactForm.name && contactForm.email && contactForm.message
                  ? "bg-purple-600 text-white"
                  : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
              disabled={
                !contactForm.name || !contactForm.email || !contactForm.message
              }
            >
              Send Message
            </button>

            {formSubmitted && (
              <div className="inline-flex items-center gap-2 text-green-600">
                <CheckCircle className="h-5 w-5" />
                <span>Message sent!</span>
              </div>
            )}
          </div>

          <div className="pt-4 text-sm text-gray-500">
            Or email directly:{" "}
            <a href="mailto:sarah@example.com" className="text-purple-600">
              sarah@example.com
            </a>
          </div>
        </form>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navigation />

      <main>
        {currentPage === "home" && <HomePage />}
        {currentPage === "booking" && <BookingPage />}
        {currentPage === "contact" && <ContactPage />}
      </main>

      <footer className="bg-gray-100 mt-12 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-600">
          © {new Date().getFullYear()} Sarah Miller — Professional Life Coach •{" "}
          <a href="mailto:sarah@example.com" className="text-purple-600">
            Contact
          </a>
        </div>
      </footer>
    </div>
  );
}
