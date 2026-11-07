import React, { createContext, useContext, useEffect, useState } from "react";
import * as SQLite from "expo-sqlite";
import { Repository } from "../lib/repository";
import { emptySnapshot, Snapshot } from "../lib/model";
import { cleanupExports } from "../lib/exports";
type Store = {
  data: Snapshot;
  ready: boolean;
  error: string;
  busy: boolean;
  retry: () => void;
  mutate: (fn: (repo: Repository) => Promise<unknown>) => Promise<void>;
};
const Context = createContext<Store | null>(null);
let repository: Promise<Repository> | undefined;
function getRepository() {
  return (repository ??= SQLite.openDatabaseAsync("mental-wellness.db")
    .then(async (db) => {
      const repo = new Repository(db);
      await repo.initialize();
      return repo;
    })
    .catch((error) => {
      repository = undefined;
      throw error;
    }));
}
export function StoreProvider({ children }: React.PropsWithChildren) {
  const [data, setData] = useState(emptySnapshot);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let active = true;
    (async () => {
      await cleanupExports();
      const repo = await getRepository();
      const next = await repo.snapshot();
      if (active) {
        setData(next);
        setReady(true);
      }
    })().catch(() => {
      if (active)
        setError(
          "Your local data could not be opened. Retry to continue; no entries have been reset.",
        );
    });
    return () => {
      active = false;
    };
  }, [attempt]);
  async function mutate(fn: (repo: Repository) => Promise<unknown>) {
    setBusy(true);
    try {
      const repo = await getRepository();
      await fn(repo);
      setData(await repo.snapshot());
    } finally {
      setBusy(false);
    }
  }
  return (
    <Context.Provider
      value={{
        data,
        ready,
        error,
        busy,
        retry: () => {
          setError("");
          setAttempt((n) => n + 1);
        },
        mutate,
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useStore() {
  const context = useContext(Context);
  if (!context) throw new Error("StoreProvider is missing");
  return context;
}
