import { useState, useRef } from "react";
import { useCMS } from "../cms/useContent";
import { EditableText, EditableArrayText } from "../cms/EditableText";
import { EditableSection } from "../cms/EditableSection";
import { EditableCardGroup } from "../cms/EditableCardGroup";
import { EditableBlockList } from "../cms/EditableBlockList";
import { PageLink } from "../components/ui";
import { IconSticker, stickerFor, iconForTitle } from "../components/brand";
import { brandColor } from "../theme";

const blocksStyle = { width: "min(1200px, 100% - 2 * var(--gutter))", margin: "0 auto" };

/* One group of offers (creators, corporate, brands): heading, intro, price cards in the home page's style.
   Each card links to its own page; cards without one go to contact. */
function OfferGroup({ id, groupKey, defaultNewItem, nav, paper, featureIndex, icon }) {
  const { getContent } = useCMS();
  const cardsKey = `${groupKey}.cards`;
  const count = (getContent(cardsKey) || []).length;
  return (
    <section className={`sb-band${paper ? " is-paper" : ""}`} id={id} aria-labelledby={`${id}-h`}>
      <div className="sb-wrap">
        <div className="sb-section-head">
          <p className="sb-script has-icon"><IconSticker name={icon} color={paper ? "yellow" : "azure"} size={52} /><EditableText contentKey={`${groupKey}.scriptLabel`} as="span" /></p>
          <h2 id={`${id}-h`}><EditableText contentKey={`${groupKey}.heading`} as="span" /></h2>
          <p className="sb-intro"><EditableText contentKey={`${groupKey}.body`} as="span" /></p>
        </div>
        <EditableCardGroup
          contentKey={cardsKey}
          gridClassName={`sb-offers is-flush${count === 2 ? " is-cols-2" : ""}`}
          defaultNewItem={defaultNewItem}
          renderCard={(c, i) => (
            <article className={`sb-offer${i === featureIndex ? " sb-offer-feature" : ""}`} style={c.bg ? { background: brandColor(c.bg) } : undefined}>
              <IconSticker name={iconForTitle(c.title)} color={stickerFor(brandColor(c.bg))} size={60} className="sb-corner-sticker" />
              <h3><EditableArrayText contentKey={cardsKey} index={i} field="title" /></h3>
              <p className="sb-price"><EditableArrayText contentKey={cardsKey} index={i} field="price" /></p>
              <p><EditableArrayText contentKey={cardsKey} index={i} field="body" /></p>
              <p className="sb-offer-tag">{c.tag ? <EditableArrayText contentKey={cardsKey} index={i} field="tag" /> : null}</p>
              <PageLink to={c.page || "contact"} nav={nav} className="sb-btn sb-btn-solid">
                {c.cta ? <EditableArrayText contentKey={cardsKey} index={i} field="cta" /> : c.page && c.page !== "contact" ? "learn more" : "get in touch"}
              </PageLink>
            </article>
          )}
        />
      </div>
    </section>
  );
}

/* ══════════════════════════════════════════════════════════════
   SERVICES: a split screen. Brands on the left, creators & founders on the
   right. Dragging the middle bar toward one side grows the OTHER side; past
   80% that side is chosen and its page opens. Each half also has a button
   (and the bar works with the arrow keys) so dragging is never required.
   ══════════════════════════════════════════════════════════════ */
const SIDES = {
  brands: { page: "for-brands", key: "services.split.brands", cards: "services.brands.cards", color: "azure", icon: "megaphone" },
  creators: { page: "for-creators", key: "services.split.creators", cards: "services.creators.cards", color: "yellow", icon: "briefcase" },
};
const PILL_SPOTS = [ // where the pills sit around the title (% of the half) and their tilt
  { left: "7%", top: "13%", r: -8 }, { right: "7%", top: "7%", r: 6 },
  { left: "6%", top: "80%", r: 5 }, { right: "7%", top: "85%", r: -6 },
];

function SplitSide({ side, width, nav }) {
  const { getContent } = useCMS();
  const s = SIDES[side];
  const cards = (getContent(s.cards) || []).filter((c) => c && c.title);
  return (
    <section className={`sb-split-side is-${s.color}`} style={{ flexBasis: `${width}%` }} aria-labelledby={`split-${side}-h`}>
      <div className="sb-split-pills" aria-hidden="true">
        {cards.slice(0, PILL_SPOTS.length).map((c, i) => (
          <span key={i} className="sb-split-pill" style={{ left: PILL_SPOTS[i].left, right: PILL_SPOTS[i].right, top: PILL_SPOTS[i].top, transform: `rotate(${PILL_SPOTS[i].r}deg)` }}>
            <IconSticker name={iconForTitle(c.title)} color={s.color === "azure" ? "yellow" : "azure"} size={34} />{c.title}
          </span>
        ))}
      </div>
      <div className="sb-split-copy">
        <IconSticker name={s.icon} color={s.color === "azure" ? "yellow" : "azure"} size={64} />
        <h2 id={`split-${side}-h`}><EditableText contentKey={`${s.key}.title`} as="span" /></h2>
        <p><EditableText contentKey={`${s.key}.body`} as="span" /></p>
        <PageLink to={s.page} nav={nav} className="sb-btn sb-btn-solid">
          <EditableText contentKey={`${s.key}.cta`} as="span" />
        </PageLink>
        {/* Services listed for screen readers, since the floating pills are decorative */}
        <ul className="sb-sr-only">{cards.map((c, i) => <li key={i}>{c.title}</li>)}</ul>
      </div>
    </section>
  );
}

function ServicesPage({ setPage }) {
  const { isEditing, getContent } = useCMS();
  const nav = (p) => { if (!isEditing) { setPage(p); window.scrollTo({ top: 0 }); } };
  const [split, setSplit] = useState(50);      // % of the width the brands side takes
  const [dragging, setDragging] = useState(false);
  const rootRef = useRef(null);

  // Past 80% a side is chosen: it slides to fill the screen, then its page opens
  const choose = (pct) => {
    const pick = pct >= 80 ? "brands" : pct <= 20 ? "creators" : null;
    if (!pick) { setSplit(50); return; }
    setSplit(pick === "brands" ? 100 : 0);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setTimeout(() => nav(SIDES[pick].page), still ? 0 : 380);
  };
  const pctAt = (clientX) => {
    const r = rootRef.current.getBoundingClientRect();
    return Math.min(92, Math.max(8, ((clientX - r.left) / r.width) * 100));
  };
  const onDown = (e) => {
    if (isEditing) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
  };
  const onMove = (e) => { if (dragging) setSplit(pctAt(e.clientX)); };
  const onUp = (e) => { if (!dragging) return; setDragging(false); choose(pctAt(e.clientX)); };
  const onKey = (e) => {
    if (e.key === "ArrowRight") { e.preventDefault(); setSplit((v) => Math.min(92, v + 8)); }
    else if (e.key === "ArrowLeft") { e.preventDefault(); setSplit((v) => Math.max(8, v - 8)); }
    else if (e.key === "Enter" || e.key === " ") { e.preventDefault(); choose(split); }
    else if (e.key === "Home") { e.preventDefault(); setSplit(50); }
  };
  const hint = getContent("services.split.hint");

  return (
    <div className="sb-home sb-inner">
      <h1 className="sb-sr-only"><EditableText contentKey="services.hero.heading" as="span" /></h1>
      <div ref={rootRef} className={`sb-split${dragging ? " is-dragging" : ""}`}>
        <SplitSide side="brands" width={split} nav={nav} />
        <div className="sb-split-bar" style={{ left: `${split}%` }}>
          <button type="button" className="sb-split-handle" role="slider" aria-orientation="horizontal"
            aria-label="drag to choose: right for brands, left for creators & founders"
            aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(split)}
            aria-valuetext={split >= 80 ? "for brands" : split <= 20 ? "for creators & founders" : "in the middle"}
            onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={() => { setDragging(false); setSplit(50); }} onKeyDown={onKey}>
            <span aria-hidden="true">‹</span><span aria-hidden="true">›</span>
          </button>
          {hint && <p className="sb-split-hint" aria-hidden="true">{hint}</p>}
        </div>
        <SplitSide side="creators" width={100 - split} nav={nav} />
      </div>
    </div>
  );
}

/* The page each side of the split leads to: its own hero, then its offers */
export function ServicesAudiencePage({ setPage, side }) {
  const { isEditing } = useCMS();
  const nav = (p) => { if (!isEditing) { setPage(p); window.scrollTo({ top: 0 }); } };
  const s = SIDES[side];
  return (
    <div className="sb-home sb-inner">
      <section className={`sb-page-hero is-${s.color}`}>
        <div className="sb-wrap">
          <p className="sb-script has-icon"><IconSticker name={s.icon} color={s.color === "azure" ? "yellow" : "azure"} size={52} /><EditableText contentKey="services.hero.scriptLabel" as="span" /></p>
          <h1><EditableText contentKey={`${s.key}.title`} as="span" /></h1>
          <p className="sb-lede"><EditableText contentKey={`${s.key}.body`} as="span" /></p>
        </div>
      </section>
      {side === "brands" ? (
        <>
          <EditableSection contentKey="visibility.services.brands">
            <OfferGroup id="brands" groupKey="services.brands" nav={nav} icon="megaphone"
              defaultNewItem={{ num: "04", title: "new partnership", price: "inquire", body: "description here", page: "contact", bg: "#F5E6DC" }} />
          </EditableSection>
          <EditableBlockList contentKey="blocks.services.brands" style={blocksStyle} />
        </>
      ) : (
        <>
          <EditableSection contentKey="visibility.services.creators">
            <OfferGroup id="creators" groupKey="services.creators" nav={nav} featureIndex={1} icon="briefcase"
              defaultNewItem={{ num: "04", title: "new service", price: "TBD", body: "description here", page: "contact", bg: "#F5E6DC" }} />
          </EditableSection>
          <EditableBlockList contentKey="blocks.services.creators" style={blocksStyle} />
          <EditableSection contentKey="visibility.services.corporate">
            <OfferGroup id="corporate" groupKey="services.corporate" nav={nav} paper icon="building"
              defaultNewItem={{ num: "03", title: "new offering", price: "custom pricing", body: "description here", page: "corporate", bg: "#E8DDD4" }} />
          </EditableSection>
          <EditableBlockList contentKey="blocks.services.corporate" style={blocksStyle} />
        </>
      )}
    </div>
  );
}

export default ServicesPage;
