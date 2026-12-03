import fs from 'fs';
import path from 'path';
import type { CareerOSState } from '../src/types/career.ts';
import { createRahulDemoState } from './fallbackData.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
const STORE_FILE = path.join(DATA_DIR, 'store.json');

interface StoreSchema {
  profiles: Record<string, CareerOSState>;
}

function ensureStore(): StoreSchema {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(STORE_FILE)) {
      const initial: StoreSchema = {
        profiles: {
          'rahul-demo': createRahulDemoState(),
        },
      };
      fs.writeFileSync(STORE_FILE, JSON.stringify(initial, null, 2), 'utf-8');
      return initial;
    }
    const raw = fs.readFileSync(STORE_FILE, 'utf-8');
    const parsed = JSON.parse(raw) as StoreSchema;
    if (!parsed.profiles || !parsed.profiles['rahul-demo']) {
      parsed.profiles = {
        ...(parsed.profiles || {}),
        'rahul-demo': createRahulDemoState(),
      };
    }
    return parsed;
  } catch {
    return {
      profiles: {
        'rahul-demo': createRahulDemoState(),
      },
    };
  }
}

function writeStore(store: StoreSchema): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(STORE_FILE, JSON.stringify(store, null, 2), 'utf-8');
  } catch (err) {
    console.error('Failed to persist store.json:', err);
  }
}

export function getProfileState(profileId: string): CareerOSState {
  const store = ensureStore();
  if (store.profiles[profileId]) {
    return store.profiles[profileId];
  }
  return store.profiles['rahul-demo'];
}

export function saveProfileState(profileId: string, state: CareerOSState): CareerOSState {
  const store = ensureStore();
  const updated: CareerOSState = {
    ...state,
    lastUpdated: new Date().toISOString(),
  };
  store.profiles[profileId] = updated;
  writeStore(store);
  return updated;
}

export function resetDemoProfile(): CareerOSState {
  const store = ensureStore();
  const fresh = createRahulDemoState();
  store.profiles['rahul-demo'] = fresh;
  writeStore(store);
  return fresh;
}
