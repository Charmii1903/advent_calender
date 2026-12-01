import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Gift, Sparkles, Music2, MapPin, Fish, Star, Ticket, Award, Monitor, CheckCircle2 } from 'lucide-react'
import { personalContent as data } from '../data/personalContent'
import { cloudinaryImages } from '../data/cloudinaryImages'
import { Phone, Mail } from 'lucide-react'

function Panel({ children }) { return <div className="experience-panel">{children}</div> }

function RevealCard({ text, button = 'Reveal this little note' }) {
  const [show, setShow] = useState(false)

  return (
    <Panel>
      <div className="experience-icon">
        <img
          src={cloudinaryImages.surpriseStickers}
          alt="Gift sticker"
          className="gift-sticker-image"
        />
      </div>

      {show ? (
        <p className="revealed-message">{text}</p>
      ) : (
        <>
          <p className="soft-copy">
            A little something has been tucked inside for you.
          </p>

          <button
            className="action-button"
            onClick={() => setShow(true)}
          >
            {button} ↗
          </button>
        </>
      )}
    </Panel>
  )
}
function ListContent({ items, checks = false }) {
  const [done, setDone] = useState([])
  return <Panel><div className="pretty-list">{items.map((x, i) => <button key={i} className={`pretty-list-item ${done.includes(i) ? 'done' : ''}`} onClick={() => checks && setDone(p => p.includes(i) ? p.filter(v => v !== i) : [...p, i])}>{checks ? <CheckCircle2 size={17} /> : <span className="list-number">0{i + 1}</span>}<span>{x}</span></button>)}</div>{checks && <small className="tiny-caption">{done.length} of {items.length} checked off</small>}</Panel>
}
function Quiz() {
  const [q, setQ] = useState(0), [score, setScore] = useState(0), [finished, setFinished] = useState(false)
  const answer = (i) => { if (i === data.quiz[q].answer) setScore(s => s + 1); if (q === data.quiz.length - 1) setFinished(true); else setQ(v => v + 1) }
  return <Panel>{finished ? <><div className="experience-icon"><Award /></div><h3>You got {score} out of {data.quiz.length}!</h3><p className="soft-copy">Not bad! Friendship points have been awarded. ♡</p><button className="action-button" onClick={() => { setQ(0); setScore(0); setFinished(false) }}>Play again</button></> : <><p className="tiny-caption">QUESTION {q + 1} / {data.quiz.length}</p><h3>{data.quiz[q].question}</h3><div className="answer-list">{data.quiz[q].options.map((o, i) => <button key={o} onClick={() => answer(i)}>{o}</button>)}</div></>}</Panel>
}

function Wheel() {
  const [result, setResult] = useState('');
  const [rotation, setRotation] = useState(0);

  const options = [
    'A virtual hug',
    'A silly meme',
    'A compliment',
    'A movie date',
    'Ice-cream date',
    'The snack you like'
  ];

  const stickers = cloudinaryImages.wheelStickers;

  const spinWheel = () => {
    setRotation(prev => prev + 1080 + Math.floor(Math.random() * 360));
    setResult(options[Math.floor(Math.random() * options.length)]);
  };

  return (
    <Panel>
      <motion.div
        className="wheel-disc"
        animate={{ rotate: rotation }}
        transition={{ duration: 2, ease: 'easeOut' }}
      >
        {stickers.map((sticker, i) => (
          <span className={`wheel-sticker wheel-sticker-${i}`} key={i}>
            <img src={sticker} alt={options[i]} />
          </span>
        ))}
      </motion.div>

      <button className="action-button" onClick={spinWheel}>
        Spin for a surprise and then text me, you will receive your gift.
      </button>

      {result && (
        <p className="revealed-message">{result}!</p>
      )}
    </Panel>
  );
}
function Fortune() {
  const [fortune, setFortune] = useState('')
  return <Panel><motion.div className="fortune-cookie" whileTap={{ scale: .92, rotate: 8 }} onClick={() => setFortune(data.fortunes[Math.floor(Math.random() * data.fortunes.length)])}>🥠<span>tap to crack</span></motion.div>{fortune && <p className="revealed-message">{fortune}</p>}</Panel>
}
function Bingo() {
  const [checked, setChecked] = useState([])
  return <Panel><div className="bingo-grid">{data.bingo.map((s, i) => <button key={i} className={checked.includes(i) ? 'marked' : ''} onClick={() => setChecked(p => p.includes(i) ? p.filter(x => x !== i) : [...p, i])}>{s}</button>)}</div><small className="tiny-caption">{checked.length}/9 squares checked</small></Panel>
}
function Vending() {
  const [mood, setMood] = useState('happy'), [message, setMessage] = useState('')
  const moods = ['happy', 'sad', 'bored', 'missing', 'motivation']
  return <Panel><div className="vending-machine"><div className="vending-top">A LITTLE SOMETHING ♡</div><div className="vending-screen">{message || 'CHOOSE YOUR MOOD'}</div><div className="mood-buttons">{moods.map(m => <button className={mood === m ? 'selected' : ''} onClick={() => { setMood(m); setMessage('') }} key={m}>{m}</button>)}</div><button className="action-button" onClick={() => { const list = data.vending[mood]; setMessage(list[Math.floor(Math.random() * list.length)]) }}>Dispense a little love</button></div></Panel>
}


function Aquarium() {
  const [hoveredFish, setHoveredFish] = useState(null);
  const [clickedFish, setClickedFish] = useState(null);

  const fishes = cloudinaryImages.fishes;

  return (
    <Panel>
      <div className="aquarium">
        <div className="water-glow" />

        {fishes.map((fish, i) => {
          const showMessage = hoveredFish === i || clickedFish === i;

          return (
            <motion.button
              key={i}
              className={`fish fish-${i} ${showMessage ? 'fish-active' : ''}`}
              animate={{
                y: [0, -9, 0],
                x: [0, i % 2 ? 7 : -7, 0],
                rotate: [0, i % 2 ? 3 : -3, 0],
              }}
              transition={{
                duration: 3 + i * 0.4,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              onMouseEnter={() => setHoveredFish(i)}
              onMouseLeave={() => setHoveredFish(null)}
              onClick={() =>
                setClickedFish((prev) => (prev === i ? null : i))
              }
              aria-label={`Fish ${i + 1}, reveal a compliment`}
            >
              <img
                src={fish}
                alt=""
                className={`fish-sticker fish-image-${i}`}
              />

              {showMessage && (
                <motion.span
                  className="fish-note"
                  initial={{ opacity: 0, scale: 0.8, y: 8 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.8, y: 8 }}
                  transition={{ duration: 0.2 }}
                >
                  {data.aquarium[i]}
                </motion.span>
              )}
            </motion.button>
          );
        })}
      </div>

      <p className="soft-copy">
        Hover over or click a little fish to discover a compliment ♡
      </p>
    </Panel>
  );
}
function Universe() {
  const [star, setStar] = useState(-1);

  return (
    <Panel>
      <div className="universe-container">
        <div className="star-sky">
          {data.universe.map((item, i) => (
            <button
              key={i}
              className={`star-point star-${i}`}
              onClick={() => setStar(i)}
              aria-label={`Open memory ${i + 1}`}
            >
              ✦
            </button>
          ))}

          {star >= 0 && (
            <motion.div
              className="universe-popup"
              key={star}
              initial={{ opacity: 0, scale: 0.75, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.3 }}
            >
              <button
                className="popup-close"
                onClick={() => setStar(-1)}
                aria-label="Close memory"
              >
                ×
              </button>

              <img
                src={cloudinaryImages.universePhotos[star]}
                alt="Our special memory"
                className="universe-photo"
              />

              <p className="universe-quote">
                “{data.universe[star].quote}”
              </p>

              <span className="universe-sparkle">
                ✧ made of memories ✧
              </span>
            </motion.div>
          )}
        </div>

        {star === -1 && (
          <p className="soft-copy">
            Choose a star. Each one is holding a little memory for you. ♡
          </p>
        )}
      </div>
    </Panel>
  );
}

function EscapeRoom() {
  const [answers, setAnswers] = useState(['', '', '']);
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState('');

  const submit = () => {
    const allCorrect = data.escape.every((item, i) => {
      const userAnswer = answers[i].trim().toLowerCase();
      const correctAnswer = item.answer.trim().toLowerCase();

      return userAnswer === correctAnswer;
    });

    if (allCorrect) {
      setUnlocked(true);
      setError('');
    } else {
      setError('Not quite, bestie! Check your clues and try again. 🎄');
    }
  };

  return (
    <Panel>
      {!unlocked ? (
        <>
          <div className="escape-clues">
            {data.escape.map((item, i) => (
              <label key={i}>
                {item.clue}

                <input
                  value={answers[i]}
                  onChange={(e) => {
                    setAnswers(a =>
                      a.map((v, j) =>
                        j === i ? e.target.value : v
                      )
                    );
                    setError('');
                  }}
                  placeholder="Your answer..."
                />
              </label>
            ))}
          </div>

          {error && <p className="escape-error">{error}</p>}

          <button className="action-button" onClick={submit}>
            Unlock the final message 🎁
          </button>
        </>
      ) : (
        <motion.div
          className="escape-success"
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="escape-gift"></div>
          <h3>You did it, My Girllll!</h3>
          <p className="revealed-message">
            {data.finalMessage}
          </p>
          <span>✧ Merry Christmas, meri Christmas! ♡ ✧</span>
        </motion.div>
      )}
    </Panel>
  );
}
function missMe() {
  return (
    <Panel>
      <p className="revealed-message">
        Whenever you miss me, just remember that I'm always
        a call away. Distance is temporary, bestie.
      </p>

      <p className="revealed-message">
        Bass ab chal call kar le! Main bas aayi,
        5 min mein niche aa jaaa! 😂❤️
      </p>
    </Panel>
  )
}
function Desktop() {
  const [active, setActive] = useState('Welcome');

  const notes = {
    Welcome: 'A tiny desktop, made just for you. ♡',
    Secret: 'You are one of my favourite people. 17 years and counting! ♡'
  };

  return (
    <Panel>
      <div className="mini-desktop">
        <div className="desktop-icons">
          {['Welcome', 'Photos', 'Playlist', 'Secret'].map(n => (
            <button key={n} onClick={() => setActive(n)}>
              <span>
                {n === 'Photos' ? '▧' : n === 'Playlist' ? '♫' : n === 'Secret' ? '♡' : '✧'}
              </span>
              {n}
            </button>
          ))}
        </div>

        <div className="desktop-note">
          {active === 'Photos' ? (
            <>
              <b>Our little memories ♡</b>
              <div className="desktop-photos">
                {cloudinaryImages.desktopPhotos.map((photo, i) => (
                  <img
                    key={i}
                    src={photo}
                    alt={`Our memory ${i + 1}`}
                  />
                ))}
              </div>
            </>
          ) : active === 'Playlist' ? (
            <>
              <b>A playlist for us ♫</b>
              <p>A little collection of songs that remind me of you.</p>
              <img
                className="desktop-qr"
                src={cloudinaryImages.qr}
                alt="Spotify playlist QR code"
              />
              <p>Scan to listen, bestie! ♡</p>
            </>
          ) : (
            <>
              <b>{active}</b>
              <p>{notes[active]}</p>
            </>
          )}
        </div>
      </div>
    </Panel>
  );
}
function GuessMemory() {
  const [guess, setGuess] = useState(''), [show, setShow] = useState(false)
  return <Panel><div className="mystery-card"><Sparkles /><p>{data.memoryClue}</p></div><input className="wide-input" value={guess} onChange={e => setGuess(e.target.value)} placeholder="What memory could it be?" /><button className="action-button" onClick={() => setShow(true)}>Check my guess</button>{show && <p className="soft-copy">The real answer is The day we did Kayaking!</p>}</Panel>
}
function Song() {
  return <Panel><div className="experience-icon">🎧</div><p className="soft-copy">A little playlist made just for you ♡</p>
    <img
      src={cloudinaryImages.qr}
      alt="Scan to listen to our Spotify playlist"
      className="spotify-qr"
    /><p className="soft-copy">Scan this and think of us. Love you, bestie! ♡</p></Panel>
}

function CouponBook() {
  const [used, setUsed] = useState([]);
  const [selectedCoupon, setSelectedCoupon] = useState(null);

  // Replace these with your contact details
  const myPhone = "918735868566";
  const myEmail = "charmisolanki1907@gmail.com";

  const redeemCoupon = (coupon, index) => {
    setUsed(prev =>
      prev.includes(index) ? prev : [...prev, index]
    );
    setSelectedCoupon(coupon);
  };

  return (
    <Panel>
      <div className="coupon-list">
        {data.coupons.map((c, i) => (
          <button
            key={i}
            className={used.includes(i) ? "coupon used" : "coupon"}
            onClick={() => redeemCoupon(c, i)}
          >
            <Ticket />
            <span>{c}</span>
            <small>
              {used.includes(i) ? "REDEEMED ♡" : "TAP TO REDEEM"}
            </small>
          </button>
        ))}
      </div>

      {selectedCoupon && (
        <div className="coupon-modal-overlay">
          <div className="coupon-redeem-modal">

            <button
              className="coupon-modal-x"
              onClick={() => setSelectedCoupon(null)}
              aria-label="Close popup"
            >
              ×
            </button>

            <div className="coupon-modal-heart">♡</div>

            <h3>Coupon Redeemed!</h3>

            <p className="coupon-redeemed-name">
              {selectedCoupon}
            </p>

            <p>
              Yayyy! Your wish is my command.
              How would you like to claim your surprise?
            </p>

            <div className="coupon-contact-options">

              <a
                href={`tel:${myPhone}`}
                className="coupon-contact-btn"
              >
                <Phone size={18} />
                <span>Call me</span>
              </a>

              <a
                href={`mailto:${myEmail}?subject=${encodeURIComponent("I redeemed a coupon! 💗")}&body=${encodeURIComponent(`Hey! I just redeemed this coupon: ${selectedCoupon} 💗`)}`}
                className="coupon-contact-btn"
              >
                <Mail size={18} />
                <span>Message / Email me</span>
              </a>

            </div>

            <button
              className="coupon-close-btn"
              onClick={() => setSelectedCoupon(null)}
            >
              I'll contact you soon ♡
            </button>

          </div>
        </div>
      )}
    </Panel>
  );
}
function BucketList() {
  const bucket = [
    "Travel the world together",
    "Live together and party hard",
    "Bollywood dance night",
    "Take matching pictures",
    "Celebrate a random day just because"
  ];

  return (
    <Panel>
      <div className="bucket-list">
        <h3>Our Unfinished Bucket List ♡</h3>
        <p>So many plans, so little time!</p>

        {bucket.map((item, index) => (
          <div key={index} className="bucket-item">
            {item}
          </div>
        ))}
      </div>
    </Panel>
  );
}
function StoryMap() {

  const chapters = [
    {
      number: '01',
      title: 'Where It All Began',
      year: 'Standard 1',
      caption: 'Two little girls who had no idea they were starting a 17-year friendship.',
      image: 'src/media/m1.jpeg',
      sticker: 'The beginning ♡'
    },
    {
      number: '02',
      title: 'The School Era',
      year: 'Our favourite chapter',
      caption: 'Endless gossip, silly fights, laughter, mischief and memories for a lifetime.',
      image: '/src/media/m2.jpeg',
      sticker: 'Partners in crime'
    },
    {
      number: '03',
      title: 'Growing Up Together',
      year: 'The teenage years',
      caption: 'Different phases, new experiences, and still a million things to talk about.',
      image: '/src/media/m3.jpeg',
      sticker: 'Our crazy era'
    },
    {
      number: '04',
      title: 'New Chapters',
      year: 'College days',
      caption: 'New beginnings, different experiences and watching each other grow.',
      image: '/src/media/m4.jpeg',
      sticker: 'Look at you!'
    },
    {
      number: '05',
      title: 'Miles Apart',
      year: 'Long-distance era',
      caption: 'Different places, busy schedules, but never any less important to each other.',
      image: '/src/media/m5.jpeg',
      sticker: 'Still close ♡'
    },
    {
      number: '06',
      title: 'The Life We are Building',
      year: 'Our working era',
      caption: 'Jobs, responsibilities, big dreams and figuring out this whole adulting thing.',
      image: '/src/media/m6.jpeg',
      sticker: 'Adulting?!'
    },
    {
      number: '07',
      title: 'To Be Continued...',
      year: 'Forever & always',
      caption: 'More trips, more laughter, more memories. We still have so much life to live!',
      image: '/src/media/m7.jpeg',
      sticker: 'The best is yet to come ♡'
    }
  ];

  return (
    <Panel>
      <div className="story-map">
        <div className="story-heading">
          <span>✧ OUR LITTLE JOURNEY ✧</span>
          <h2>17 Years of Us</h2>
          <p>From Standard 1 to wherever life takes us...</p>
          <div className="story-start">A friendship worth every mile ♡</div>
        </div>

        <svg className="story-road" viewBox="0 0 400 1600" preserveAspectRatio="none">
          <path
            d="M200 0 C200 100 50 120 80 230 S350 330 300 450 S40 550 90 680 S350 780 300 900 S40 1020 90 1150 S350 1260 280 1390 S150 1500 200 1600"
            fill="none"
            stroke="#fff5ed"
            strokeWidth="48"
            strokeLinecap="round"
          />
          <path
            d="M200 0 C200 100 50 120 80 230 S350 330 300 450 S40 550 90 680 S350 780 300 900 S40 1020 90 1150 S350 1260 280 1390 S150 1500 200 1600"
            fill="none"
            stroke="#c99a9a"
            strokeWidth="2"
            strokeDasharray="9 12"
          />
        </svg>

        <div className="story-chapters">
          {chapters.map((item, index) => (
            <motion.div
              className={`story-chapter ${index % 2 === 0 ? 'left' : 'right'}`}
              key={item.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <div className="story-stop">
                <span>{item.number}</span>
              </div>

              <div className="story-card">
                <div className="story-polaroid">
                  <img
                    src={cloudinaryImages.memories[index]}
                    alt={item.title}
                  />
                  <span>{item.sticker}</span>
                </div>

                <div className="story-card-text">
                  <small>{item.year}</small>
                  <h3>{item.title}</h3>
                  <p>{item.caption}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="story-ending">
          <span>♡</span>
          <h3>17 years down...</h3>
          <p>And a lifetime of memories still waiting for us.</p>
          <b>Love you, bestie! ♡</b>
        </div>
      </div>
    </Panel>
  );
}
function SurpriseContent({ item }) {
  switch (item.type) {
    case 'letter': return <RevealCard text={data.letter} />
    case 'five': return <ListContent items={data.fiveThings} />
    case 'memory': return <RevealCard text={`${data.memoryTitle}. ${data.memoryText}`} />
    case 'appreciation': return <RevealCard text={data.appreciation} />
    case 'missMe': return <RevealCard text={data.missMe[0]} button="Open when you miss me" />
    case 'someday': return <ListContent items={data.someday} checks />
    case 'voice': return <Panel><div className="experience-icon"><Music2 /></div><p className="soft-copy">A voice note, just for you.</p><audio className="audio-player" controls src={cloudinaryImages.audio}><track kind="captions" /></audio><small className="tiny-caption">Add your recording at public/media/voice-note.mp3</small></Panel>
    case 'quiz': return <Quiz />
    case 'guess-memory': return <GuessMemory />
    case 'song': return <Song />
    case 'wheel': return <Wheel />
    case 'coupons': return <CouponBook />

    case 'certificate':
      return (
        <Panel>
          <div className="certificate-image-wrapper">
            <img
              src={cloudinaryImages.certificate}
              alt="A personalised friendship certificate"
              className="certificate-image"
            />
          </div>

          <a
            href={cloudinaryImages.certificate}
            download="FriendshipCertificate.jpeg"
            className="action-button certificate-download"
          >
            ♡ Download Your Certificate
          </a>
        </Panel>
      );
    case 'wrapped': return <Panel><div className="wrapped-stats"><div><b>∞</b><span>memories to keep</span></div><div><b>100%</b><span>appreciated</span></div><div><b>1</b><span>very special you</span></div></div><p className="soft-copy">Oficially 17 years of countless inside jokes, unlimited gossip, Beautiful and fun memories. From Standard 1 to forever. Lifetime membership: permanently approved! ♡</p></Panel>
    case 'awards': return <ListContent items={data.awards} />
    case 'fortune': return <Fortune />
    case 'desktop': return <Desktop />
    case 'bingo': return <Bingo />
    case 'unsaid': return <ListContent items={data.unsaid} />
    case 'map': return <StoryMap />
    case 'bucket': return <BucketList />;
    case 'universe': return <Universe />
    case 'vending': return <Vending />
    case 'aquarium': return <Aquarium />
    case 'escape': return <EscapeRoom />
    default: return <RevealCard text={data.finalMessage} />
  }
}
export default SurpriseContent