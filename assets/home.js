// The buttons that change a picture: cars, circuits and weather. Without this script the page shows the first of each.
{
  const $ = (id) => document.getElementById(id);

  // Loads the new picture first, so that the old one stays until it is there. The last button pressed wins.
  function show(img, src, small, alt) {
    const next = new Image();
    if (small) {
      next.sizes = img.sizes;
      next.srcset = small;
    }
    next.src = src;
    img.wanted = src;
    const put = () => {
      if (img.wanted !== src) return;
      if (small) img.srcset = small;
      img.src = src;
      img.alt = alt;
    };
    next.decode().then(put, put);
  }

  function choose(box, change) {
    const buttons = [...document.querySelectorAll(box + ' button')];
    for (const button of buttons)
      button.addEventListener('click', () => {
        for (const other of buttons) other.setAttribute('aria-pressed', String(other === button));
        change(button.dataset, button);
      });
  }

  choose('.tiles', (car) => {
    const at = 'assets/cars/' + car.pic;
    show($('car'), at + '.webp', `${at}-s.webp 800w, ${at}.webp 1600w`, `Car ${car.n} of ${car.team} in the workshop`);
    $('team').textContent = car.team;
    $('who').textContent = car.who;
    $('ad').textContent = car.ad;
  });

  choose('.list', (track, button) => {
    show($('track'), `assets/circuits/${track.pic}.webp`, '', 'A table model of ' + button.textContent);
    $('tname').textContent = button.textContent;
    $('tplace').textContent = track.place;
    $('tabout').textContent = track.about;
    $('tkm').textContent = track.km;
  });

  choose('.plates', (sky) => {
    const at = 'assets/race-' + sky.pic;
    show($('wx'), at + '.webp', `${at}-s.webp 900w, ${at}.webp 1800w`, sky.alt);
    $('wxsay').textContent = sky.say;
  });

  // Gerald crawls for 24 minutes, so whoever is distracted by it can stop him. For those who ask for less motion he never starts.
  const gerald = document.querySelector('.gerald');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const stop = document.createElement('button');
  stop.type = 'button';
  stop.dataset.stopsMotion = '';
  stop.textContent = 'Stop the snail';
  stop.addEventListener('click', () => {
    stop.textContent = gerald.classList.toggle('rests') ? 'Let the snail go on' : 'Stop the snail';
  });
  const showStop = () => (stop.hidden = calm.matches);
  calm.addEventListener('change', showStop);
  showStop();
  gerald.classList.add('crawls');
  document.querySelector('.by .in').append(stop);
}
