
const SavedUniversities = () => {
  return (
    <div className="min-h-screen bg-[#FFFEFA] p-6">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-3xl font-bold text-[#543416]">
          Saved Universities
        </h1>

        <p className="mt-2 text-[#493A2D]">
          Keep track of universities you are interested in.
        </p>

        <div className="mt-8 rounded-xl border border-[#E5DED3] bg-white p-10 text-center">
          <h2 className="text-xl font-semibold text-[#543416]">
            No Saved Universities Yet
          </h2>

          <p className="mt-3 text-[#493A2D]">
            Explore universities and save your favourites here.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SavedUniversities;
