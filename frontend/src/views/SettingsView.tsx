import { useSettings } from "../hooks/useSettings";

export function SettingsView() {
  const { notificationOffset, handleSaveSettings, handleSubscribe } =
    useSettings();

  return (
    <div className="flex flex-col flex-1 px-4 pt-6 pb-24 h-full overflow-y-auto">
      <h1 className="text-lg font-bold text-white mb-5">Ajustes</h1>

      <div className="bg-gray-800 border border-gray-700/50 rounded-xl p-4 mb-5">
        <h2 className="text-sm font-semibold text-white mb-1">Notificações</h2>
        <p className="text-xs text-gray-400 mb-4">
          Ative as notificações para ser lembrado de suas tarefas nos horários
          marcados.
        </p>
        <button
          onClick={() => handleSubscribe(false)}
          className="w-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-sm font-medium rounded-lg py-2.5 active:scale-[0.98] transition-transform"
        >
          Habilitar Push no Dispositivo
        </button>
      </div>

      <div className="bg-gray-800 border border-gray-700/50 rounded-xl p-4">
        <h2 className="text-sm font-semibold text-white mb-1">Antecedência</h2>
        <p className="text-xs text-gray-400 mb-4">
          Quantos minutos antes deseja receber o lembrete?
        </p>
        <div className="flex items-center gap-3">
          <input
            id="notification-offset-input"
            type="number"
            className="bg-gray-900 border border-gray-700 text-white text-sm rounded-lg p-2 w-20 text-center focus:ring-2 focus:ring-indigo-500 outline-none"
            defaultValue={notificationOffset}
            min="0"
          />
          <span className="text-sm text-gray-300 font-medium">minutos</span>
        </div>
        <button
          onClick={() => {
            const el = document.getElementById(
              "notification-offset-input"
            ) as HTMLInputElement;
            if (el) handleSaveSettings(Number(el.value));
          }}
          className="w-full bg-indigo-600 text-white text-sm font-medium rounded-lg py-2.5 mt-4 active:scale-[0.98] transition-transform"
        >
          Salvar
        </button>
      </div>
    </div>
  );
}
