const tags = [
  "AI","ML","Database","Backend","Frontend",
  "Hosting","Compute","Storage","Serverless",
  "Authentication","CDN","Analytics","Mobile",
  "Devops","Security"
];

const budgets = ["free","low","medium","high"];
const levels = ["beginner","intermediate","advanced"];

export default function Filters({
  selected,setSelected,budget,setBudget,level,setLevel
}) {

  const toggle = (tag) => {
    if (selected.includes(tag)) {
      setSelected(selected.filter(t => t !== tag));
    } else {
      setSelected([...selected, tag]);
    }
  };

  return (
    <div className="bg-white p-8 rounded-2xl shadow mt-10 text-left">

      <h2 className="font-bold text-lg mb-4">Select your criteria</h2>

      {/* TAGS */}
      <div className="flex flex-wrap gap-3 mb-8">
        {tags.map(tag => (
          <button
            key={tag}
            onClick={() => toggle(tag)}
            className={`px-4 py-2 rounded-full text-sm ${
              selected.includes(tag)
                ? "bg-purple-600 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {tag}
          </button>
        ))}
      </div>

      {/* BUDGET */}
      <h3 className="font-bold mb-2">Budget</h3>
      <div className="flex gap-3 mb-6">
        {budgets.map(b => (
          <button
            key={b}
            onClick={() => setBudget(b)}
            className={`px-4 py-2 rounded ${
              budget === b
                ? "bg-green-500 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {b}
          </button>
        ))}
      </div>

      {/* EXPERIENCE */}
      <h3 className="font-bold mb-2">Experience</h3>
      <div className="flex gap-3">
        {levels.map(l => (
          <button
            key={l}
            onClick={() => setLevel(l)}
            className={`px-4 py-2 rounded ${
              level === l
                ? "bg-blue-500 text-white"
                : "bg-gray-200 hover:bg-gray-300"
            }`}
          >
            {l}
          </button>
        ))}
      </div>

    </div>
  );
}