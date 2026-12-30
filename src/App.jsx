import { memo, useState } from 'react';

const fortunes = [
  'В новом году тебя ждёт приятная встреча, которая согреет сердце.',
  'Смелая идея принесёт больше радости, чем ты ожидаешь.',
  'Впереди год маленьких побед, из которых сложится большой успех.',
  'Одна случайная улыбка станет началом хорошей истории.',
  'Твоё терпение скоро превратится в повод для гордости.',
  'Новый навык откроет дверь к неожиданным возможностям.',
  'В этом году у тебя будет больше поводов сказать: «Вот это удача!»',
  'Тёплый разговор поможет найти ответ на важный вопрос.',
  'Путешествие или прогулка подарит вдохновение и новые силы.',
  'Тебя ждёт приятный сюрприз от человека, который о тебе помнит.',
  'Самое доброе решение года — чаще выбирать то, что радует тебя.',
  'Дела, которые казались сложными, начнут складываться легко.',
  'В новом году рядом окажутся люди, с которыми можно быть собой.',
  'Твоя искренность вернётся к тебе теплом и благодарностью.',
  'Один новый шанс поможет приблизиться к давней мечте.',
  'Впереди много поводов смеяться — не пропускай ни одного.',
  'Хорошая новость придёт именно тогда, когда она будет нужна.',
  'Этот год принесёт больше уюта, спокойствия и счастливых вечеров.',
  'Твой талант заметят — не стесняйся показывать, что умеешь.',
  'В новом году начнётся что-то прекрасное. Доверься этому началу.'
];

const ornaments = [
  { color: 'ruby', symbol: '✦', label: 'Рубиновый' },
  { color: 'gold', symbol: '✧', label: 'Золотой' },
  { color: 'ice', symbol: '❄', label: 'Ледяной' },
  { color: 'emerald', symbol: '✷', label: 'Изумрудный' },
  { color: 'violet', symbol: '✺', label: 'Аметистовый' }
];

const Snowfall = memo(function Snowfall() {
  const [flakes] = useState(() => Array.from({ length: 34 }, (_, index) => {
    const laneWidth = 100 / 34;
    const duration = 18 + Math.random() * 16;
    return {
      left: `${index * laneWidth + Math.random() * laneWidth}%`,
      delay: `${-Math.random() * duration}s`,
      duration: `${duration}s`,
      size: `${10 + Math.random() * 12}px`,
      drift: `${Math.random() * 100 - 50}px`,
      opacity: 0.55 + Math.random() * 0.4
    };
  }));

  return <div className="snowfall" aria-hidden="true">{flakes.map((flake, index) => <span key={index} style={{ '--flake-left': flake.left, '--flake-delay': flake.delay, '--flake-duration': flake.duration, '--flake-size': flake.size, '--flake-drift': flake.drift, '--flake-opacity': flake.opacity }} />)}</div>;
});
function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export default function App() {
  const [name, setName] = useState('');
  const [started, setStarted] = useState(false);
  const [chosen, setChosen] = useState(null);
  const [predictions] = useState(() => shuffle(fortunes));

  function begin(event) {
    event.preventDefault();
    if (name.trim()) setStarted(true);
  }

  function choose(index) {
    if (chosen !== null) return;
    setChosen(index);
  }

  function restart() {
    setChosen(null);
    setStarted(false);
    setName('');
    window.location.reload();
  }

  return (
    <main className="page-shell">
      <Snowfall />
      <header className="topline"><span className="brand-mark">✳</span><span>ЗИМНЯЯ МАГИЯ</span><span className="year">НОВЫЙ ГОД · 2027</span></header>

      {!started ? (
        <section className="welcome card">
          <div className="eyebrow"><span /> ТВОЙ ЛИЧНЫЙ ПРЕДСКАЗАТЕЛЬ <span /></div>
          <div className="hero-ornament" aria-hidden="true"><i>✧</i><b>✦</b><i>✧</i></div>
          <h1>Пусть чудо<br /><em>найдёт тебя</em></h1>
          <p className="intro">Впиши своё имя и выбери новогодний шар.<br />Внутри — послание для тебя на этот год.</p>
          <form onSubmit={begin} className="name-form">
            <label htmlFor="name">Как тебя зовут?</label>
            <div className="input-row"><input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Твоё имя" maxLength="32" autoComplete="given-name" required /><button type="submit" aria-label="Продолжить">Продолжить <span>→</span></button></div>
          </form>
          <div className="tiny-note">✧　Одно желание. Один шар. Одно предсказание.　✧</div>
        </section>
      ) : (
        <section className="selection card">
          <div className="eyebrow"><span /> ПОСЛУШАЙ СВОЮ ИНТУИЦИЮ <span /></div>
          <h1 className="selection-title">{chosen === null ? <>Выбери свой<br /><em>новогодний шар</em></> : <>Твоё предсказание,<br /><em>{name.trim()}</em></>}</h1>
          <p className="intro">{chosen === null ? 'Не раздумывай долго — какой шар притягивает взгляд?' : 'Пусть это доброе послание останется с тобой.'}</p>
          <div className="ornaments" aria-label="Выбери один из пяти шаров">
            {ornaments.map((item, index) => <button key={item.color} className={`ornament ${item.color} ${chosen === index ? 'selected' : ''} ${chosen !== null && chosen !== index ? 'dimmed' : ''}`} onClick={() => choose(index)} disabled={chosen !== null} aria-label={`${item.label} новогодний шар`}>
              <span className="cap" /><span className="ball"><span className="shine" /><span className="symbol">{item.symbol}</span></span>
            </button>)}
          </div>
          {chosen === null ? <div className="choose-hint">НАЖМИ НА ШАР, КОТОРЫЙ ТЕБЕ НРАВИТСЯ</div> : <div className="fortune reveal" role="status"><div className="fortune-star">✦</div><p>{predictions[chosen]}</p><div className="fortune-sign">С теплом и верой в чудо <span>✧</span></div><div className="ksyu-greeting">Ксю поздравляет тебя с Новым годом! <span>🎄</span></div></div>}
          {chosen !== null && <button className="again" onClick={restart}>Загадаю ещё раз <span>↗</span></button>}
        </section>
      )}
      <footer>СОЗДАНО ДЛЯ МАЛЕНЬКОГО НОВОГОДНЕГО ЧУДА <span>✦</span><span className="author-tag">by kottnuar</span></footer>
    </main>
  );
}
