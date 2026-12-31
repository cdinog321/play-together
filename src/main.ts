import './styles/app.css';
import { games } from './core/registry';
import { launchGame } from './core/engine';

const app = document.querySelector<HTMLDivElement>('#app')!;
let stopGame: (() => void) | undefined;

function render() {
  stopGame?.();
  stopGame = undefined;
  const id = new URLSearchParams(location.hash.slice(1)).get('game');
  const game = games.find((entry) => entry.id === id);
  if (!game) {
    app.innerHTML = `
      <main class="shell">
        <header class="library-header">
          <div class="wordmark"><span class="logo" aria-hidden="true">P</span> Play Together</div>
          <h1>Arcade</h1>
          <p>Pick a game to play.</p>
        </header>
        <div class="library-grid">
          ${games.map((entry) => `<a class="game-tile" href="#game=${encodeURIComponent(entry.id)}" aria-label="Play ${entry.title}">
            <img src="${entry.artwork}" alt="" width="512" height="512" />
          </a>`).join('')}
        </div>
      </main>`;
    return;
  }
  app.innerHTML = `
    <main class="play-screen">
      <div class="game-viewport" id="game-viewport" aria-label="${game.title} game area"></div>
      <section class="result-screen" id="result-screen" hidden aria-label="Round results">
        <div class="result-card">
          <span class="result-kicker">ROUND COMPLETE</span>
          <h1 id="result-score"></h1>
          <button class="result-primary" id="retry" type="button">New round</button>
          <button class="result-secondary" id="lobby" type="button">Back to lobby</button>
        </div>
      </section>
    </main>`;
  const viewport = app.querySelector<HTMLElement>('#game-viewport')!;
  const result = app.querySelector<HTMLElement>('#result-screen')!;
  const start = () => {
    stopGame?.();
    result.hidden = true;
    viewport.inert = false;
    stopGame = launchGame(viewport, game, (score) => {
      viewport.inert = true;
      app.querySelector<HTMLElement>('#result-score')!.textContent = score;
      result.hidden = false;
      app.querySelector<HTMLButtonElement>('#retry')!.focus();
    });
  };
  app.querySelector('#retry')!.addEventListener('click', start);
  app.querySelector('#lobby')!.addEventListener('click', () => { location.hash = ''; });
  start();
}

window.addEventListener('hashchange', render);
render();


