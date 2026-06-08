module.exports = function setupReconnect(createBot) {
  return () => setTimeout(createBot, 5000);
};