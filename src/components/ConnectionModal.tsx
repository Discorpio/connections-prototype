import { useState } from "react";

export default function ConnectionModal({ connection, onClose }: any) {
  const [saved, setSaved] = useState(false);

  const renderAuth = () => {
    if (connection.authType === "oauth") {
      return (
        <button className="bg-blue-600 text-white px-4 py-2 rounded-xl">
          Предоставить доступ (OAuth)
        </button>
      );
    }

    if (connection.authType === "apiKey") {
      return (
        <div className="space-y-2">
          <input
            placeholder="API Key"
            className="w-full border p-2 rounded"
          />
          <input
            placeholder="Secret"
            className="w-full border p-2 rounded"
          />
        </div>
      );
    }

    return (
      <>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-xl mb-2">
          OAuth
        </button>
        <input placeholder="API Key" className="w-full border p-2 rounded" />
      </>
    );
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-xl rounded-2xl p-6 relative max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 text-gray-500"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-2">{connection.name}</h2>
        <p className="text-gray-600 mb-6">{connection.description}</p>

        {/* Auth */}
        <div className="mb-6">
          <h3 className="font-semibold mb-2">Авторизация</h3>
          {renderAuth()}
        </div>

        {/* Permissions */}
        <div className="mb-6 bg-gray-100 p-4 rounded-xl">
          <h3 className="font-semibold mb-2">Права доступа</h3>
          <p className="text-sm">{connection.permissionsInfo}</p>
        </div>

        {/* Links */}
        {connection.links?.length > 0 && (
          <div className="mb-6">
            <h3 className="font-semibold mb-2">Быстрые ссылки</h3>
            <ul className="space-y-1 text-blue-600">
              {connection.links.map((l: any, i: number) => (
                <li key={i}>
                  <a href={l.url} target="_blank">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Screenshots */}
        {connection.screenshots?.length > 0 && (
          <div className="mb-6">
            <h3 className="font-semibold mb-2">Скриншоты</h3>
            <div className="grid grid-cols-2 gap-2">
              {connection.screenshots.map((s: string, i: number) => (
                <div
                  key={i}
                  className="h-24 bg-gray-200 rounded flex items-center justify-center text-xs"
                >
                  {s}
                </div>
              ))}
            </div>
          </div>
        )}

        <button
          onClick={() => setSaved(true)}
          className="w-full bg-black text-white py-3 rounded-xl"
        >
          Сохранить подключение
        </button>

        {saved && (
          <div className="mt-3 text-green-600 text-sm">
            ✅ Подключение сохранено (mock)
          </div>
        )}
      </div>
    </div>
  );
}
