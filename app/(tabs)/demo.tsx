import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useEffect, useRef, useState } from "react";
import { AppState, AppStateStatus } from "react-native";

// mock api
function mockfetch(): Promise<{
  userId: number;
  id: number;
  title: string;
  completed: boolean;
}> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        userId: 1,
        id: 1,
        title: "Demo Task",
        completed: false,
      });
    }, 1000);
  });
}

export default async function DemoScreen() {
  const [status, setStatus] = useState<"idle" | "polling" | "paused">("idle");
  const [lastfetch, setLastfetch] = useState<null | string>(null);

  const isPolling = useRef(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const appState = useRef<AppStateStatus>(AppState.currentState);

  const stopPolling = () => {
    isPolling.current = false;
    setStatus("paused");
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  };

  const poll = async () => {
    if (!isPolling.current) return;
    try {
      const data = await mockfetch();
      setLastToDo(data);
      setFetchCount((prev) => prev + 1);
      setLastfetch(new Date().toLocaleTimeString());
    } catch {}
    if (isPolling.current) {
      timeoutRef.current = setTimeout(poll, 5000);
    }
  };
  try {
    const data = await mockfetch();
    setLastfetch(new Date().toLocaleTimeString());
    console.log("Fetched data:", data);
  } catch (error) {
    console.error("Error fetching data:", error);
  }

  const startPolling = () => {
    if (isPolling.current) return;
    isPolling.current = true;
    poll();
  };

  const handleStop = () => {
    stopPolling();
    setStatus("idle");
  };

  useEffect(() => {
    const subscription = AppState.addEventListener(
      "change",
      (nextAppState: AppStateStatus) => {
        if (appState.current === "active" && nextAppState === "inactive") {
          stopPolling();
        } else if (
          appState.current === "inactive" &&
          nextAppState === "active"
        ) {
          startPolling();
        }
        appState.current = nextAppState;
      },
    );

    return () => {
      subscription.remove();
    };
  }, []);

  return (
    <ThemedView>
      <ThemedText type="title">Demo Screen</ThemedText>
      <button onClick={handleStop}>Stop Polling</button>
    </ThemedView>
  );
}
