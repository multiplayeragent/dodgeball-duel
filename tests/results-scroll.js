// Run in the offline page console at 568 × 320 with touch enabled.
// Swipe up the match list gutter from (120, 235) to (120, 55), pause, then lift and tap Play again.
(() => {
  if (!net?.offline || game()?.phase !== "play") throw new Error("Start on a fresh offline court.");
  const g = game(), card = document.querySelector("#over .card");
  const kills = Object.fromEntries(g.teams.flat().slice(0, 6).map((id, i) => [id, [6 - i, nameOf(id)]]));
  writeGame({ ...g, phase: "over", win: 0, wins: [3, 1], kills, overAt: Date.now() + CONFIG.resultsMs });

  // Listen above the document handler so a canceled or stopped move fails the check.
  let move;
  window.addEventListener("touchmove", (e) => { move = e; }, { once: true });
  card.addEventListener("touchend", () => {
    const button = $("again"), r = button.getBoundingClientRect();
    console.assert(move && card.contains(move.target) && !move.defaultPrevented, "Card drag should bubble uncanceled");
    console.assert(card.scrollTop > 0 && document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2) === button, "Play again should be reachable");
  }, { once: true });
})();
