import { useState } from "react";
import Navbar from "./components/Navbar";
import Filters from "./components/Filters";
import ServiceCard from "./components/ServiceCard";
import services from "./data/services";

function App() {
  const [selectedTags, setSelectedTags] = useState([]);
  const [budget, setBudget] = useState("");
  const [level, setLevel] = useState("");
  const [view, setView] = useState("home");
  const [selectedService, setSelectedService] = useState(null);
  const [search, setSearch] = useState("");

  // ✅ FIXED FILTER LOGIC
  const filtered = services.filter((s) => {
    // TAG MATCH (case-insensitive)
    const tagMatch =
      selectedTags.length === 0 ||
      selectedTags.some((tag) =>
        s.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
      );

    // ✅ FIXED (price → budget)
    const budgetMatch = !budget || s.budget === budget;

    const levelMatch = !level || s.level === level;

    const searchMatch =
      s.name.toLowerCase().includes(search.toLowerCase());

    return tagMatch && budgetMatch && levelMatch && searchMatch;
  });

  return (
    <div className="bg-gray-50 min-h-screen flex justify-center">
      <div className="w-full max-w-6xl">

        {/* NAVBAR */}
        <Navbar setView={setView} />

        {/* ================= HOME ================= */}
        {view === "home" && (
          <div className="px-4 text-center">

            <h1 className="text-5xl font-extrabold mt-10">
              Cloud shopping{" "}
              <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                made simple.
              </span>
            </h1>

            <p className="text-gray-500 mt-4">
              Choose your requirements and get the best cloud services instantly.
            </p>

            <Filters
              selected={selectedTags}
              setSelected={setSelectedTags}
              budget={budget}
              setBudget={setBudget}
              level={level}
              setLevel={setLevel}
            />

            {/* RESULTS */}
            <div className="mt-12 flex flex-wrap gap-6 justify-center">
              {filtered.length === 0 ? (
                <p className="text-gray-500">
                  ❌ No recommendations match your filters
                </p>
              ) : (
                filtered.map((s, i) => (
                  <ServiceCard
                    key={i}
                    service={s}
                    onClick={() => {
                      setSelectedService(s);
                      setView("details");
                    }}
                  />
                ))
              )}
            </div>
          </div>
        )}

        {/* ================= CATALOG ================= */}
        {view === "catalog" && (
          <div className="px-4 mt-10">

            <h1 className="text-3xl font-bold mb-2">
              Service Catalog
            </h1>

            <p className="text-gray-500 mb-6">
              Search and explore cloud services.
            </p>

            {/* SEARCH BAR */}
            <div className="flex gap-4 mb-8">
              <input
                type="text"
                placeholder="Search services..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full p-3 border rounded-lg shadow-sm"
              />

              <button className="bg-gray-200 px-4 rounded-lg">
                Filters
              </button>
            </div>

            {/* RESULTS */}
            <div className="grid md:grid-cols-3 gap-6">
              {filtered.length === 0 ? (
                <p className="text-gray-500">
                  ❌ No services found
                </p>
              ) : (
                filtered.map((s, i) => (
                  <ServiceCard
                    key={i}
                    service={s}
                    onClick={() => {
                      setSelectedService(s);
                      setView("details");
                    }}
                  />
                ))
              )}
            </div>

          </div>
        )}

        {/* ================= DETAILS ================= */}
        {view === "details" && selectedService && (
          <div className="px-6 mt-10">

            <button
              onClick={() => setView("catalog")}
              className="text-gray-500 mb-6 hover:text-black"
            >
              ← Back to catalog
            </button>

            <div className="flex items-center gap-6 mb-10">

              <div className="w-20 h-20 bg-gray-200 rounded-2xl flex items-center justify-center text-3xl font-bold text-purple-600">
                {selectedService.name[0]}
              </div>

              <div>
                <h1 className="text-4xl font-bold">
                  {selectedService.name}
                </h1>

                <p className="text-gray-500">
                  {selectedService.provider}
                </p>

                <div className="flex gap-2 mt-3 flex-wrap">
                  {selectedService.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-3 gap-6">

              <div className="md:col-span-2 bg-white p-6 rounded-2xl shadow">

                <h2 className="text-xl font-bold mb-3">
                  About this service
                </h2>

                {/* ✅ FIXED desc → description */}
                <p className="text-gray-600">
                  {selectedService.description}
                </p>

                <h3 className="mt-6 font-bold">
                  Common Use Cases
                </h3>

                <div className="flex gap-3 mt-3 flex-wrap">
                  {selectedService.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="bg-gray-100 px-4 py-2 rounded-full text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-4">

                <div className="bg-white p-5 rounded-2xl shadow">
                  <h3 className="font-bold mb-2">
                    Target Audience
                  </h3>

                  <p className="text-gray-500 text-sm">
                    Experience Required
                  </p>

                  <p className="font-bold capitalize mt-1">
                    {selectedService.level}
                  </p>
                </div>

                <button
                  onClick={() =>
                    window.open(selectedService.pricingUrl, "_blank")
                  }
                  className="w-full bg-gradient-to-r from-purple-600 to-pink-500 text-white py-3 rounded-xl shadow hover:scale-105 transition"
                >
                  View Pricing Details ↗
                </button>

                <button
                  onClick={() =>
                    window.open(selectedService.docsUrl, "_blank")
                  }
                  className="w-full bg-gray-100 py-3 rounded-xl hover:bg-gray-200 transition"
                >
                  Read Documentation ↗
                </button>

              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}

export default App;