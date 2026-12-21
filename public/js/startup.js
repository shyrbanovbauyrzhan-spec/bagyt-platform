function storageFor(name) {
  const memory = new Map();
  return {
    getItem(key) {
      if (memory.has(key)) return memory.get(key);
      try { return window[name].getItem(key); } catch { return null; }
    },
    setItem(key, value) {
      try {
        window[name].setItem(key, value);
        memory.delete(key);
      } catch { memory.set(key, String(value)); }
    },
    removeItem(key) {
      try {
        window[name].removeItem(key);
        memory.delete(key);
      } catch { memory.set(key, null); }
    },
  };
}

export const preferences = storageFor('localStorage');
export const pageSession = storageFor('sessionStorage');

export function withDeadline(promise, milliseconds = 8000) {
  let timer;
  const deadline = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error('Connection timed out')), milliseconds);
  });
  return Promise.race([promise, deadline]).finally(() => clearTimeout(timer));
}

export function loadSupabase(wait = 8000) {
  if (window.supabase?.createClient) return Promise.resolve(window.supabase.createClient);
  const script = document.createElement('script');
  script.src = new URL('./vendor/supabase-2.120.1.js', import.meta.url).href;
  return withDeadline(new Promise((resolve, reject) => {
    script.onload = () => {
      if (window.supabase?.createClient) resolve(window.supabase.createClient);
      else reject(new Error('Could not initialise authentication'));
    };
    script.onerror = () => reject(new Error('Could not load authentication'));
    document.head.append(script);
  }), wait).catch(error => {
    script.remove();
    throw error;
  });
}
