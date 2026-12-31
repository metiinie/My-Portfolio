export const setProgress = (setLoading: (value: number) => void) => {
  let percent = 0;
  let isDestroyed = false;

  let interval = setInterval(() => {
    if (isDestroyed) {
      clearInterval(interval);
      return;
    }
    if (percent < 75) {
      const step = Math.floor(Math.random() * 4) + 5;
      percent = Math.min(percent + step, 75);
      setLoading(percent);
    } else if (percent < 95) {
      percent = percent + 2;
      setLoading(percent);
    } else {
      clearInterval(interval);
    }
  }, 25);

  function clear() {
    clearInterval(interval);
    if (!isDestroyed) {
      setLoading(100);
    }
  }

  function destroy() {
    isDestroyed = true;
    clearInterval(interval);
  }

  function loaded() {
    return new Promise<number>((resolve) => {
      clearInterval(interval);
      if (isDestroyed) {
        resolve(100);
        return;
      }
      interval = setInterval(() => {
        if (isDestroyed) {
          clearInterval(interval);
          resolve(100);
          return;
        }
        if (percent < 100) {
          percent = Math.min(percent + 10, 100);
          setLoading(percent);
        } else {
          clearInterval(interval);
          resolve(percent);
        }
      }, 10);
    });
  }
  return { loaded, percent, clear, destroy };
};
