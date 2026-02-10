import { useState } from "react";
import { connections } from "../data/connections.config";
import ConnectionCard from "../components/ConnectionCard";
import ConnectionModal from "../components/ConnectionModal";

export default function ConnectionsPage() {
  const [selected, setSelected] = useState<any | null>(null);

  return (
    <div className="p-10 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Подключения</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {connections.map((c) => (
          <ConnectionCard key={c.id} connection={c} onClick={() => setSelected(c)} />
        ))}
      </div>

      {selected && (
        <ConnectionModal
          connection={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}
