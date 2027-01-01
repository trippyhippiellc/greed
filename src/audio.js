/*R14A00*/

/*R14A01*/

/*R14A02*/

/*R14A03*/

        shot('gameover', 1, 0.66);
      } else if (name === 'click') {
        shot('click', 0.95 + Math.random() * 0.1, 0.5);
      }
    } catch (err) { /* audio must never stop play */ }
  }

  function setMutedLocal(v) {
    const m = setMuted(v);
    applyVolume();
    if (!m && ctx) { resumeCtx(); startScheduler(); }
    return m;
  }

  attachListeners();

  return {
    unlock: unlock,
    play: play,
    setMuted: setMutedLocal,
    toggleMute: function () { return setMutedLocal(!isMuted()); },
    isMuted: isMuted
  };
}

