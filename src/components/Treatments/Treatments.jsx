import Icon from "../Icon";
import Reveal from "../Reveal";
import shared from "../../styles/shared.module.css";
import styles from "./Treatments.module.css";

const TREATMENTS = [
  {
    index: "01",
    title: "Traditional Thai Massage",
    desc: "Stretching and acupressure along the body's energy lines.",
    prices: ["THB 600", "THB 900", "THB 1,200"],
    photo: "/assets/images/hero-detail.png",
    gold: false,
  },
  {
    index: "02",
    title: "Aroma Oil Massage",
    desc: "Long, flowing strokes with warm aromatic oils.",
    prices: ["THB 600", "THB 900", "THB 1,200"],
    photo: "/assets/images/treatment-hover.png",
    gold: false,
  },
  {
    index: "03",
    title: "Four Hands Massage",
    desc: "Two therapists in perfect rhythm.",
    prices: ["THB 1,200", "THB 1,800", "THB 2,400"],
    photo: "/assets/images/bento-tile.png",
    gold: false,
  },
];

export default function Treatments() {
  return (
    <section className={`${shared.section} ${styles.treatments}`} id="treatments">
      <Reveal className={`${shared.splitHeader} ${styles.header}`}>
        <div className={`${shared.splitLeft} ${styles.headerLeft}`}>
          <p className={`${shared.eyebrow} ${shared.eyebrowGold500} ${styles.eyebrow}`}>Treatments</p>
          <h2 className={`${shared.hXl} ${shared.goldGrad} ${styles.heading}`}>Choose your ritual.</h2>
        </div>
        <p className={`${shared.splitDesc} ${shared.splitDescLight} ${styles.headerDesc}`}>
          Every treatment comes in 60, 90 or 120 minutes (90 min is 1.5×, 120 min is 2× the 60-min price).
          Tap one to open WhatsApp.
        </p>
      </Reveal>

      <div className={styles.treatmentList}>
        {TREATMENTS.map((t) => (
          <Reveal
            as="a"
            key={t.index}
            href="#"
            className={styles.treatmentRow}
          >
            <span className={styles.tTop}>
              <span className={styles.tIndex}>{t.index}</span>
              <span className={styles.tTitleWrap}>
                <span className={`${styles.tTitle} ${t.gold ? shared.goldGrad : ""}`}>{t.title}</span>
                <span className={styles.tDesc}>{t.desc}</span>
                <span className={styles.cursorPhotoWrap} aria-hidden="true">
                  <img className={styles.cursorPhoto} src={t.photo} alt="" loading="lazy" />
                </span>
              </span>
            </span>
            <span className={styles.tMeta}>
              <span className={styles.tDurations}>
                <span className={styles.durationGroup}>
                  <span className={styles.durationLabel}>60 mins</span>
                  <span className={styles.durationPrice}>{t.prices[0]}</span>
                </span>
                <span className={styles.durationGroup}>
                  <span className={styles.durationLabel}>90 mins</span>
                  <span className={styles.durationPrice}>{t.prices[1]}</span>
                </span>
                <span className={styles.durationGroup}>
                  <span className={styles.durationLabel}>120 mins</span>
                  <span className={styles.durationPrice}>{t.prices[2]}</span>
                </span>
              </span>
              {/* <span className={styles.tPrice}>
                <span className={styles.tFrom}>from</span>
                <span className={styles.tAmount}>{t.prices[0]}</span>
              </span> */}
            </span>
            <span className={styles.tCircle}>
              <Icon name="arrow-right" size={22} />
            </span>
          </Reveal>
        ))}
      </div>

      <p className={styles.finePrint}>
        Prices in Thai baht. Travel within central Pattaya is included; far-out areas may add a small fee,
        confirmed when you book.
      </p>
    </section>
  );
}
