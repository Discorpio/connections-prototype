export default function ConnectionCard({ connection, onClick }: any) {
  return (
    <div
      onClick={onClick}
      className="bg-white p-5 rounded-2xl shadow hover:shadow-lg cursor-pointer transition"
    >
      <div className="text-xl font-semibold mb-2">{connection.name}</div>

      <span className="text-xs bg-gray-200 px-2 py-1 rounded">
        Not connected
      </span>

      <button className="mt-4 w-full bg-black text-white py-2 rounded-xl">
        Подключить
      </button>
    </div>
  );
}
