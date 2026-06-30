function stringFunctor(s, fn) {
  let chars = s.split('');
  return chars
    .map((char) => {
      return fn(char);
    })
    .join('\n');
}

function plus1(value) {
  return value + 1;
}

function minus1(value) {
  return value - 1;
}

function addTime(value) {
  // const time =  value + ' ' + time.toString().slice(0, 4) + ' ' + time.toString().slice(8)
  const time = now.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });
  return value + ' ' + time;
}
const now = new Date();


console.log(stringFunctor('HAD', addTime));
