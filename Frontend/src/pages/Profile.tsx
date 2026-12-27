
import { useEffect, useState } from "react";
import api from "../services/api";

function Profile() {
  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    nationality: "",
    phoneNumber: "",
    qualification: "",
    gpa: "",
    graduationYear: "",
    ielts: "",
    greGmat: "",
    workExperience: "",
    targetDegree: "",
    preferredIntake: "",
    annualBudget: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    api.get("/users/me")
      .then((res) => setProfile((prev) => ({ ...prev, ...res.data.user })))
      .catch(() => setMessage("Unable to load profile."));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setLoading(true);
    setMessage("");

    try {
      const { email, ...updatedProfile } = profile;
      await api.put("/users/me", updatedProfile);
      setMessage("Profile updated successfully!");
    } catch {
      setMessage("Unable to update profile.");
    } finally {
      setLoading(false);
    }
  };

  const inputStyle =
    "w-full h-11 rounded-lg border border-[#E5DED3] bg-[#FFFEFA] px-3 text-sm text-[#493A2D] outline-none focus:border-[#718044]";

  const labelStyle = "mb-2 block text-sm font-medium text-[#493A2D]";

  const fields = [
    ["fullName", "Full name"],
    ["email", "Email address"],
    ["nationality", "Nationality"],
    ["phoneNumber", "Phone number"],
    ["qualification", "Current qualification"],
    ["gpa", "GPA / Percentage"],
    ["graduationYear", "Graduation year"],
    ["ielts", "English test (IELTS)"],
    ["greGmat", "GRE / GMAT (Optional)"],
    ["workExperience", "Work experience"],
  ];

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">
      <h1 className="text-2xl font-bold text-[#543416]">My Profile</h1>

      <section className="rounded-2xl border border-[#E5DED3] bg-white p-6">
        <h2 className="mb-5 text-lg font-bold text-[#543416]">
          Personal Information
        </h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {fields.map(([name, label]) => (
            <div key={name}>
              <label className={labelStyle}>{label}</label>
              <input
                name={name}
                value={profile[name as keyof typeof profile]}
                onChange={handleChange}
                className={inputStyle}
                readOnly={name === "email"}
              />
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-[#E5DED3] bg-white p-6">
        <h2 className="mb-5 text-lg font-bold text-[#543416]">
          Study Preferences
        </h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className={labelStyle}>Target degree</label>
            <select
              name="targetDegree"
              value={profile.targetDegree}
              onChange={handleChange}
              className={inputStyle}
            >
              <option value="">Select degree</option>
              <option>Bachelor's</option>
              <option>Master's</option>
              <option>PhD</option>
            </select>
          </div>

          <div>
            <label className={labelStyle}>Preferred intake</label>
            <select
              name="preferredIntake"
              value={profile.preferredIntake}
              onChange={handleChange}
              className={inputStyle}
            >
              <option value="">Select intake</option>
              <option>January</option>
              <option>May</option>
              <option>September</option>
            </select>
          </div>

          <div>
            <label className={labelStyle}>Annual budget (USD)</label>
            <input
              name="annualBudget"
              value={profile.annualBudget}
              onChange={handleChange}
              className={inputStyle}
              placeholder="Enter budget"
            />
          </div>
        </div>

        <div className="mt-6 flex justify-end border-t border-[#E5DED3] pt-5">
          <button
            onClick={handleSave}
            disabled={loading}
            className="rounded-lg bg-[#543416] px-5 py-3 text-sm font-semibold text-white hover:bg-[#402710] disabled:opacity-50"
          >
            {loading ? "Saving..." : "Save Profile"}
          </button>
        </div>

        {message && (
          <p className="mt-4 text-sm text-[#718044]">{message}</p>
        )}
      </section>
    </div>
  );
}

export default Profile;
