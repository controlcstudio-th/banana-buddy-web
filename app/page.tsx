import Image from "next/image";

const topics = [
  {
    number: "01",
    label: "AI IMAGE",
    title: "ภาพที่ตรงใจ",
    description:
      "แกะโครงสร้างพรอมต์ จัดองค์ประกอบ และรักษาคาแรกเตอร์ให้ภาพต่อเนื่องมากขึ้น",
    accent: "cyan",
  },
  {
    number: "02",
    label: "AI VIDEO",
    title: "วิดีโอที่เล่าเรื่อง",
    description:
      "เปลี่ยนไอเดียให้เป็นช็อตที่ชัด ตั้งแต่ภาพตั้งต้น มุมกล้อง ไปจนถึงเวิร์กโฟลว์พร้อมใช้",
    accent: "yellow",
  },
  {
    number: "03",
    label: "AI MUSIC",
    title: "เพลงที่มีคาแรกเตอร์",
    description:
      "คุมอารมณ์ แนวดนตรี และรายละเอียดสำคัญด้วยภาษาง่าย ๆ ที่ครีเอเตอร์หยิบไปลองได้ทันที",
    accent: "pink",
  },
];

export default function Home() {
  return (
    <main>
      <section className="hero" id="top">
        <nav className="nav shell" aria-label="เมนูหลัก">
          <a className="brand" href="#top" aria-label="Banana Buddy Pro หน้าแรก">
            <Image
              className="brand-mark"
              src="/banana-buddy-pro.webp"
              alt=""
              width={48}
              height={48}
              priority
              unoptimized
            />
            <span>
              Banana Buddy <strong>Pro</strong>
            </span>
          </a>

          <div className="nav-links">
            <a href="#learn">สิ่งที่เราแบ่งปัน</a>
            <a href="#buddy">รู้จักเรา</a>
          </div>

          <a className="nav-cta" href="#learn">
            เริ่มสำรวจ
            <span aria-hidden="true">↘</span>
          </a>
        </nav>

        <div className="hero-grid shell">
          <div className="hero-copy">
            <div className="eyebrow">
              <span className="pulse" />
              AI CREATIVE BUDDY FOR EVERYONE
            </div>

            <h1>
              ไอเดีย <span className="text-cyan">AI</span> ที่มือใหม่
              <br />
              ก็เริ่ม<span className="text-yellow">สร้างได้เลย</span>
            </h1>

            <p className="hero-description">
              Banana Buddy Pro ช่วยเปลี่ยนเรื่องภาพ วิดีโอ และเพลงด้วย AI
              ให้เข้าใจง่าย สนุก และหยิบไปใช้กับคอนเทนต์จริงได้ทันที
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#learn">
                เริ่มสำรวจไอเดีย
                <span aria-hidden="true">→</span>
              </a>
              <a className="button button-secondary" href="#buddy">
                รู้จัก Banana Buddy
              </a>
            </div>

            <div className="proof-row" aria-label="จุดเด่นของ Banana Buddy Pro">
              <span>✓ ไม่ต้องเก่งศัพท์เทคนิค</span>
              <span>✓ เน้นวิธีที่นำไปใช้ได้จริง</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="มาสคอต Banana Buddy Pro">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="visual-glow" />
            <div className="mascot-frame">
              <Image
                src="/banana-buddy-pro.webp"
                alt="มาสคอตกล้วย Banana Buddy Pro กับกล้องวิดีโอและไอคอนพรอมต์"
                width={900}
                height={900}
                sizes="(max-width: 800px) 88vw, 46vw"
                priority
                unoptimized
              />
            </div>
            <div className="floating-chip chip-image">
              <span className="chip-icon cyan-dot" />
              IMAGE
            </div>
            <div className="floating-chip chip-video">
              <span className="play-icon">▶</span>
              VIDEO
            </div>
            <div className="floating-chip chip-music">
              <span aria-hidden="true">♪</span>
              MUSIC
            </div>
          </div>
        </div>

        <a className="scroll-cue" href="#learn" aria-label="เลื่อนไปดูหัวข้อ">
          <span>เลื่อนเพื่อสำรวจ</span>
          <i aria-hidden="true">↓</i>
        </a>
      </section>

      <section className="topics section shell" id="learn">
        <div className="section-heading">
          <div>
            <p className="kicker">CREATE WITH CONFIDENCE</p>
            <h2>
              เรื่อง AI ที่ดูยาก
              <br />
              เราช่วย<span className="text-yellow">ย่อยให้เป็นเรื่องง่าย</span>
            </h2>
          </div>
          <p>
            เรียนจากไอเดีย เทคนิค และตัวอย่างที่ออกแบบมาเพื่อครีเอเตอร์มือใหม่
            โดยเฉพาะ — ไม่ต้องจำศัพท์เยอะ ก็เริ่มลงมือได้
          </p>
        </div>

        <div className="topic-grid">
          {topics.map((topic) => (
            <article className={`topic-card ${topic.accent}`} key={topic.number}>
              <div className="card-topline">
                <span>{topic.label}</span>
                <span>{topic.number}</span>
              </div>
              <div className="card-symbol" aria-hidden="true">
                {topic.number === "01" ? "✦" : topic.number === "02" ? "▷" : "♫"}
              </div>
              <h3>{topic.title}</h3>
              <p>{topic.description}</p>
              <a href="#buddy" aria-label={`ดูแนวทางเรื่อง${topic.title}`}>
                ดูแนวทาง <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="buddy-section section shell" id="buddy">
        <div className="buddy-panel">
          <div className="banana-ring" aria-hidden="true">
            <Image
              src="/banana-buddy-pro.webp"
              alt=""
              width={220}
              height={220}
              sizes="220px"
              unoptimized
            />
          </div>

          <div className="buddy-copy">
            <p className="kicker">YOUR CREATIVE COMPANION</p>
            <h2>
              ไม่ต้องเก่ง AI ตั้งแต่วันแรก
              <br />
              แค่มี <span className="text-cyan">Buddy</span> ที่อธิบายรู้เรื่อง
            </h2>
            <p>
              เราแชร์ความรู้แบบเพื่อนคุยกับเพื่อน — ชัด เป็นขั้นตอน
              และพร้อมให้เอาไปต่อยอดเป็นงานในสไตล์ของคุณ
            </p>
          </div>

          <div className="buddy-action">
            <span className="mini-label">พร้อมสร้างชิ้นแรกหรือยัง?</span>
            <a className="button button-primary" href="#learn">
              เลือกเรื่องที่อยากลอง <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      <footer className="footer shell">
        <a className="brand footer-brand" href="#top">
          <Image
            className="brand-mark"
            src="/banana-buddy-pro.webp"
            alt=""
            width={42}
            height={42}
            unoptimized
          />
          <span>
            Banana Buddy <strong>Pro</strong>
          </span>
        </a>
        <p>Ideas, insights & practical AI techniques for creators.</p>
        <a href="#top">กลับด้านบน ↑</a>
      </footer>
    </main>
  );
}
