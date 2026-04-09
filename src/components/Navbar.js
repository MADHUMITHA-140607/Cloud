export default function Navbar({ setView }) {
  return (
    <div className="flex justify-between items-center px-6 py-4 bg-white shadow">
      <h1
        onClick={() => setView("home")}
        className="text-2xl font-bold text-purple-600 cursor-pointer"
      >
        CloudReco
      </h1>

      <div className="flex gap-4">
        <button onClick={() => setView("catalog")}>
          Browse Catalog
        </button>

        <button
          onClick={() => setView("home")}
          className="bg-purple-600 text-white px-4 py-2 rounded-full"
        >
          Find Services
        </button>
      </div>
    </div>
  );
}