import { useState, useEffect } from "react";
import { toast } from "sonner";
import { api } from "../services/api";

export function useSettings() {
  const [notificationOffset, setNotificationOffset] = useState(5);
  const [settingsLoaded, setSettingsLoaded] = useState(false);

  useEffect(() => {
    if (!settingsLoaded) {
      api
        .get("/settings")
        .then((res) => {
          if (res.data.notification_offset) {
            setNotificationOffset(Number(res.data.notification_offset));
          }
          setSettingsLoaded(true);
        })
        .catch((err) => {
          console.error(err);
          setSettingsLoaded(true);
        });
    }
  }, [settingsLoaded]);

  const handleSaveSettings = async (offset: number) => {
    try {
      await api.put("/settings", {
        offset: offset.toString(),
      });
      toast.success("Configurações salvas!");
      setNotificationOffset(offset);
    } catch (err) {
      toast.error("Erro ao salvar configurações");
    }
  };

  const handleSubscribe = async (silent = false) => {
    try {
      const response = await api.get("/vapid-public-key");
      const vapidPublicKey = response.data.trim();

      const padding = "=".repeat((4 - (vapidPublicKey.length % 4)) % 4);
      const base64 = (vapidPublicKey + padding)
        .replace(/\-/g, "+")
        .replace(/_/g, "/");
      const rawData = window.atob(base64);
      const convertedVapidKey = new Uint8Array(rawData.length);
      for (let i = 0; i < rawData.length; ++i) {
        convertedVapidKey[i] = rawData.charCodeAt(i);
      }

      const registration = await navigator.serviceWorker.ready;
      const subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: convertedVapidKey,
      });

      await api.post("/subscribe", subscription);
      if (!silent) toast.success("Inscrito para notificações com sucesso!");
    } catch (err) {
      console.error(err);
      if (!silent) {
        toast.error(
          `Erro ao se inscrever: ${err instanceof Error ? err.message : String(err)}`
        );
      }
    }
  };

  return {
    notificationOffset,
    settingsLoaded,
    handleSaveSettings,
    handleSubscribe,
  };
}
