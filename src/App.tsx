import { memo, useRef, useState, type CSSProperties, type FormEvent, type MouseEvent as ReactMouseEvent } from 'react';
import { fortunes, ornaments, partyEmojis, shuffle } from './utils';

type SnowflakeStyle = CSSProperties & {
  '--flake-left': string;
  '--flake-delay': string;
  '--flake-duration': string;
  '--flake-size': string;
  '--flake-drift': string;
  '--flake-opacity': number;
};

const Snowfall = memo(function Snowfall() {
  const [flakes] = useState<SnowflakeStyle[]>(() => Array.from({ length: 1000 }, (_, index) => {
    const laneWidth = 100 / 34;
    const duration = 18 + Math.random() * 16;
    return {
      '--flake-left': `${index * laneWidth + Math.random() * laneWidth}%`,
      '--flake-delay': `${-Math.random() * duration}s`,
      '--flake-duration': `${duration}s`,
      '--flake-size': `${10 + Math.random() * 12}px`,
      '--flake-drift': `${Math.random() * 100 - 50}px`,
      '--flake-opacity': 0.55 + Math.random() * 0.4
    };
  }));

  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((flake, index) => <span key={index} style={flake} />)}
    </div>
  );
});
type PartyEmojiStyle = CSSProperties & {
  '--party-x': string;
  '--party-y': string;
  '--party-dx': string;
  '--party-dy': string;
  '--party-delay': string;
  '--party-size': string;
};

export default function App() {
  const giftStageRef = useRef<HTMLDivElement>(null);
  const gifPreloadRef = useRef<HTMLImageElement | null>(null);
  const [name, setName] = useState('');
  const [giftStarted, setGiftStarted] = useState(false);
  const [gifVisible, setGifVisible] = useState(false);
  const [party, setParty] = useState<PartyEmojiStyle[]>([]);
  const [started, setStarted] = useState(false);
  const [chosen, setChosen] = useState<number | null>(null);
  const [predictions] = useState(() => shuffle(fortunes));

  function begin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (name.trim()) setStarted(true);
  }

  function choose(index: number) {
    if (chosen !== null) return;
    if (!gifPreloadRef.current) {
      gifPreloadRef.current = new Image();
      gifPreloadRef.current.src = `${import.meta.env.BASE_URL}xiu.gif`;
    }
    setChosen(index);
  }

  function openGift(event: ReactMouseEvent<HTMLButtonElement>) {
    if (giftStarted) return;
    const bounds = giftStageRef.current?.getBoundingClientRect();
    if (!bounds) return;

    const originX = event.clientX - bounds.left;
    const originY = event.clientY - bounds.top;
    const burst = Array.from({ length: 42 }, (): PartyEmojiStyle => {
      const angle = Math.random() * Math.PI * 2;
      const distance = 90 + Math.random() * 380;
      return {
        '--party-x': `${originX}px`,
        '--party-y': `${originY}px`,
        '--party-dx': `${Math.cos(angle) * distance}px`,
        '--party-dy': `${Math.sin(angle) * distance}px`,
        '--party-delay': `${Math.random() * 180}ms`,
        '--party-size': `${24 + Math.random() * 34}px`
      };
    });

    setParty(burst);
    setGiftStarted(true);
    window.setTimeout(() => setGifVisible(true), 1700);
    window.setTimeout(() => setParty([]), 2300);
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
            <div className="input-row"><input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Твоё имя" maxLength={32} autoComplete="given-name" required /><button type="submit" aria-label="Продолжить">Продолжить <span>→</span></button></div>
          </form>
          <div className="tiny-note">✧　Одно желание. Один шар. Одно предсказание.　✧</div>
        </section>
      ) : (
        <section className="selection card">
          <div className="eyebrow"><span /> ПОСЛУШАЙ СВОЮ ИНТУИЦИЮ <span /></div>
          <h1 className="selection-title">{chosen === null ? <>Выбери свой<br /><em>новогодний шар</em></> : <>Твоё предсказание,<br /><em>{name.trim()}</em></>}</h1>
          <p className="intro">{chosen === null ? 'Не раздумывай долго — какой шар притягивает взгляд?' : gifVisible ? 'Пусть это доброе послание останется с тобой.' : 'Ты выбрал свой шар — теперь открой подарок!'}</p>
          {chosen === null ? (
            <>
              <div className="ornaments" aria-label="Выбери один из пяти шаров">
                {ornaments.map((item, index) => <button key={item.color} className={`ornament ${item.color}`} onClick={() => choose(index)} aria-label={`${item.label} новогодний шар`}>
                  <span className="cap" /><span className="ball"><span className="shine" /><span className="symbol">{item.symbol}</span></span>
                </button>)}
              </div>
              <div className="choose-hint">НАЖМИ НА ШАР, КОТОРЫЙ ТЕБЕ НРАВИТСЯ</div>
            </>
          ) : gifVisible ? (
            <>
              <div className="fortune reveal" role="status">
                <img className="fortune-gif" src={`${import.meta.env.BASE_URL}xiu.gif`} alt="Новогодняя анимация" loading="eager" decoding="async" />
                <div className="fortune-star">✦</div>
                <p>{predictions[chosen]}</p>
                <div className="fortune-sign">С теплом и верой в чудо <span>✧</span></div>
                <div className="ksyu-greeting">Ксю поздравляет тебя с Новым годом! <span>🎄</span></div>
              </div>
              <button className="again" onClick={restart}>Загадаю ещё раз <span>↗</span></button>
            </>
          ) : (
            <div className="gift-stage" ref={giftStageRef}>
              <button className={`gift-button ${giftStarted ? 'gift-opening' : ''}`} onClick={openGift} disabled={giftStarted} aria-label="Открыть новогодний подарок">
                <span className="gift-emoji" aria-hidden="true">🎁</span>
                <span className="gift-label">{giftStarted ? 'СЮРПРИЗ УЖЕ ЛЕТИТ!' : 'НАЖМИ НА МЕНЯ!'}</span>
              </button>
              {party.map((emoji, index) => <span key={index} className="party-emoji" style={emoji} aria-hidden="true">{partyEmojis[index % partyEmojis.length]}</span>)}
            </div>
          )}
        </section>
      )}
      <footer>СОЗДАНО ДЛЯ МАЛЕНЬКОГО НОВОГОДНЕГО ЧУДА <span>✦</span><span className="author-tag">by kottnuar</span></footer>
    </main>
  );
}
