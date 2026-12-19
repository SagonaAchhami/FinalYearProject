
function Profile() {
  const inputStyle =
    "w-full h-11 rounded-lg border border-[#E5DED3] bg-[#FFFEFA] px-3 text-sm text-[#493A2D] outline-none focus:border-[#718044]";

  const labelStyle =
    "mb-2 block text-sm font-medium text-[#493A2D]";

  return (
    <div className="mx-auto w-full max-w-6xl space-y-6">

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#543416]">
            My Profile
          </h1>
          
        </div>

        <button className="rounded-lg bg-[#718044] px-5 py-3 text-sm font-semibold text-white hover:bg-[#5F6C38]">
          Ask AI Counsellor
        </button>
      </div>

      {/* Student Overview */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E5DED3] bg-white p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#543416] text-lg font-bold text-white">
            SN
          </div>

          <div>
            <h2 className="font-bold text-[#543416]">
              Student Name
            </h2>
            <p className="mt-1 text-sm text-[#493A2D]/60">
              Student Profile
            </p>
          </div>
        </div>

        <div>
          <p className="mb-2 text-sm font-semibold text-[#718044]">
            85% Complete
          </p>
          <div className="h-2 w-40 overflow-hidden rounded-full bg-[#F3E8D5]">
            <div className="h-full w-[85%] rounded-full bg-[#718044]" />
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <section className="rounded-2xl border border-[#E5DED3] bg-white p-6 sm:p-7">
        <h2 className="text-lg font-bold text-[#543416]">
          Personal Information
        </h2>
        

        <div className="grid gap-5 sm:grid-cols-2">
          {["Full name", "Email address", "Nationality", "Phone number"].map(
            (item) => (
              <div key={item}>
                <label className={labelStyle}>{item}</label>
                <input className={inputStyle} />
              </div>
            )
          )}
        </div>
      </section>

      {/* Academic Information */}
      <section className="rounded-2xl border border-[#E5DED3] bg-white p-6 sm:p-7">
        <h2 className="text-lg font-bold text-[#543416]">
          Academic Background & Test Scores
        </h2>
        

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Current qualification",
            "GPA / Percentage",
            "Graduation year",
            "English test (IELTS)",
            "GRE / GMAT (Optional)",
            "Work experience",
          ].map((item) => (
            <div key={item}>
              <label className={labelStyle}>{item}</label>
              <input className={inputStyle} />
            </div>
          ))}
        </div>
      </section>

      {/* Study Preferences */}
      <section className="rounded-2xl border border-[#E5DED3] bg-white p-6 sm:p-7">
        <h2 className="text-lg font-bold text-[#543416]">
          Study Preferences
        </h2>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className={labelStyle}>Target degree</label>
            <select className={inputStyle}>
              <option>Select degree</option>
              <option>Bachelor's</option>
              <option>Master's</option>
              <option>PhD</option>
            </select>
          </div>

          <div>
            <label className={labelStyle}>Preferred intake</label>
            <select className={inputStyle}>
              <option>Select intake</option>
              <option>January</option>
              <option>May</option>
              <option>September</option>
            </select>
          </div>

          <div>
            <label className={labelStyle}>Annual budget (USD)</label>
            <input className={inputStyle} placeholder="Enter budget" />
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-end gap-3 border-t border-[#E5DED3] pt-5">
          <button className="rounded-lg bg-[#F3E8D5] px-5 py-3 text-sm font-semibold text-[#543416] hover:bg-[#EBDCC4]">
            Discard Changes
          </button>

          <button className="rounded-lg bg-[#543416] px-5 py-3 text-sm font-semibold text-white hover:bg-[#402710]">
            Save & Update Matches
          </button>
        </div>
      </section>

    </div>
  );
}

export default Profile;
