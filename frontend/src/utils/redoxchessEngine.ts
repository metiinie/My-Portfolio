class RedoxChessEngine {
  private engine: Worker | null = null;
  private onMoveCallback: ((move: string) => void) | null = null;
  private onErrorCallback: ((reason: string) => void) | null = null;
  private _isReady = false;

  get isReady() {
    return this._isReady;
  }

  async init(onError?: (reason: string) => void) {
    this.onErrorCallback = onError || null;
    return new Promise<void>((resolve, reject) => {
      try {
        this.engine = new Worker("/redoxchess.js");
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Failed to start chess worker";
        this.onErrorCallback?.(msg);
        reject(err);
        return;
      }

      this.engine.onerror = (event) => {
        const msg = event.message || "Chess engine worker failed";
        this.onErrorCallback?.(msg);
        if (!this._isReady) {
          reject(new Error(msg));
        }
      };

      this.engine.onmessage = (event) => {
        const message = String(event.data || "");

        if (message === "readyok") {
          this._isReady = true;
          resolve();
        } else if (message.startsWith("bestmove")) {
          const move = message.split(" ")[1] || "";
          if (this.onMoveCallback) {
            const cb = this.onMoveCallback;
            this.onMoveCallback = null;
            cb(move);
          }
        }
      };

      this.send("uci");
      this.send("isready");
    });
  }

  private send(command: string) {
    if (this.engine) {
      this.engine.postMessage(command);
    }
  }

  setPosition(fen: string) {
    this.send(`position fen ${fen}`);
  }

  getBestMove(onMove: (move: string) => void, depth = 12) {
    this.onMoveCallback = onMove;
    this.send(`go depth ${depth}`);
  }

  stop() {
    this.onMoveCallback = null;
    this.send("stop");
  }

  quit() {
    this.onMoveCallback = null;
    if (this.engine) {
      this.send("quit");
      this.engine.terminate();
      this.engine = null;
    }
  }
}

export default RedoxChessEngine;
