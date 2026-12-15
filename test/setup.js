global.requestAnimationFrame = function (callback) {
  setTimeout(callback, 0);
};

// The tests reload React between cases, so cleanup is wired up in setupAfterEnv.js only
process.env.RTL_SKIP_AUTO_CLEANUP = 'true';
