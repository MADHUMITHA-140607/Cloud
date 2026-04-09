export default function ServiceCard({ service, onClick }) {
  return (
    <div
      onClick={onClick}
      className="bg-white p-6 rounded-xl shadow hover:shadow-2xl hover:scale-105 transition-all duration-300 cursor-pointer"
    >
      {/* NAME */}
      <h3 className="font-bold text-lg">{service.name}</h3>

      {/* PROVIDER */}
      <p className="text-sm text-gray-400">{service.provider}</p>

      {/* DESCRIPTION ✅ FIXED */}
      <p className="mt-2 text-gray-600">
        {service.description}
      </p>

      {/* TAGS */}
      <div className="flex flex-wrap gap-2 mt-3">
        {service.tags.map((tag, i) => (
          <span
            key={i}
            className="text-xs bg-gray-100 px-2 py-1 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* BUTTON */}
      <button className="mt-4 w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition">
        View Details →
      </button>
    </div>
  );
}