import UserPlaceholderImg from "../../assets/user-placeholder.png";

export default function PsychologistCard() {
  return (
    <div className="w-full max-w-md mx-auto rounded-2xl shadow-lg overflow-hidden border border-gray-200 bg-white p-4">
      {/* Top Section */}
      <div className="flex items-center gap-4">
        {/* Profile Image */}
        <div className="w-16 h-16 rounded-full bg-gray-200 overflow-hidden">
          <img
            src={UserPlaceholderImg}
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Info */}
        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Ms. Minakshy Iyer
          </h2>
          <p className="text-sm text-gray-600">Counselling Psychologist</p>
          <p className="text-xs text-gray-500">
            MA - Counseling Psychology, Diploma in Counselling Skills
          </p>
          <p className="text-xs font-medium text-gray-700 mt-1">
            04 years of experience
          </p>
        </div>
      </div>

      {/* Expertise */}
      <div className="mt-4">
        <p className="text-sm font-semibold text-gray-700">Expertise:</p>
        <div className="flex flex-wrap gap-2 mt-1">
          {[
            "Adult ADHD",
            "Anger Management",
            "Anxiety Disorder",
            "Breakup",
            "Bullying",
          ].map((item) => (
            <span
              key={item}
              className="px-2 py-1 text-xs rounded-lg"
              style={{
                color: "#4A6FA5",
                backgroundColor: "rgba(74, 111, 165, 0.4)",
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Languages */}
      <div className="mt-3">
        <p className="text-sm font-semibold text-gray-700">Language:</p>
        <p className="text-sm text-gray-600">English, Hindi, Tamil</p>
      </div>

      {/* Session Mode */}
      <div className="mt-3">
        <p className="text-sm font-semibold text-gray-700">Session Mode:</p>
        <p className="text-sm text-gray-600">Video call, Chat, Voice call</p>
      </div>

      {/* Buttons */}
      <div className="flex justify-between items-center mt-5">
        <button className="rounded-xl px-4 py-2 border border-gray-300 hover:bg-gray-100 text-gray-700 text-sm">
          View Profile
        </button>
        <button className="bg-[var(--primary-blue)] hover:bg-[var(--btn-primary-hover)] px-8 py-3 rounded-lg text-white font-semibold text-sm tracking-wide shadow-md">
          Book Session
        </button>
      </div>
    </div>
  );
}
