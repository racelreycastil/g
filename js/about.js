const stats = [
  ['Items', cartCount()],
  ['Auctions', Object.values(read('auctions', {})).filter(a => a.mine).length],
  ['Trades', Object.keys(read('offers', {})).length],
  ['Lessons you voted on', Object.values(read('votes', {})).filter(v => v !== 0).length],
  ['Messages sent to support', read('messages', []).length]
];
document.getElementById('stats').innerHTML = stats.map(s => '<li>' + s[0] + ': <strong>' + s[1] + '</strong></li>').join('');
