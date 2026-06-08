module.exports = function antiAfk(bot) {
  setInterval(() => {
    if (!bot) return;
    bot.setControlState('jump', true);
    setTimeout(() => bot.setControlState('jump', false), 300);
  }, 30000);
};