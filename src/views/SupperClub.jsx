"use client";

import { content } from "../content";
import { PAGES } from "../pages";
import { WORKSHOPS } from "../config";
import { T } from "../theme";
import Layout from "../Layout";
import { FadeIn } from "../ui";
import { CalEmbed, LazyMount } from "../CalEmbed";
import { track, getSource } from "../analytics";
import { StarBurst, PetroSpiral, Divider } from "../ornaments";
import { sectionPad, headingStyle, subStyle, eyebrow, btnPrimary, asLink } from "../styles";

export default function SupperClub({ lang = "en" }) {
  const t = content[lang];
  const sp = t.supper_page;
  const slug = WORKSHOPS.supper.slug;

  return (
    <Layout lang={lang} pageKey="supper" hasReserve>
      {/* ─── HEADER ─── */}
      <section style={{ background: T.dark, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 120, right: "8%", pointerEvents: "none" }}><PetroSpiral size={80} opacity={0.05} color={T.gold} /></div>
        <div style={{ ...sectionPad, paddingTop: 140, paddingBottom: 72, textAlign: "center" }}>
          <p style={eyebrow()}>{sp.kicker}</p>
          <h1 style={{ fontFamily: "'EB Garamond', serif", fontWeight: 400, fontSize: "clamp(36px, 6vw, 60px)", color: T.ivory, lineHeight: 1.15, margin: "0 auto 20px", maxWidth: 720 }}>{sp.title}</h1>
          <p style={{ fontFamily: "'Karla', sans-serif", fontSize: 17, color: T.warmGrayLight, maxWidth: 600, margin: "0 auto 36px", lineHeight: 1.7 }}>{sp.text}</p>
          <a href="#reserve" onClick={() => track("reserve_click", { click_text: sp.cta, click_url: "#reserve" })} style={asLink(btnPrimary)}>{sp.cta}</a>
        </div>
      </section>

      {/* ─── MENU ─── */}
      <section style={{ background: T.dark, borderTop: "1px solid rgba(196,147,63,0.1)" }}>
        <div style={{ ...sectionPad, maxWidth: 640, textAlign: "center" }}>
          <FadeIn>
            <h2 style={{ ...headingStyle(T.ivory), textAlign: "center", fontStyle: "italic", marginBottom: 40 }}>{sp.menuTitle}</h2>
            {sp.menu.map((m) => (
              <div key={m.course} style={{ marginBottom: 36 }}>
                <h3 style={{ fontFamily: "'EB Garamond', serif", fontStyle: "italic", fontWeight: 400, fontSize: 28, color: T.gold, margin: "0 0 12px" }}>{m.course}</h3>
                {m.dishes.map((d) => (
                  <p key={d} style={{ fontFamily: "'Karla', sans-serif", fontSize: 16, color: T.ivory, lineHeight: 1.6, margin: "0 0 10px" }}>{d}</p>
                ))}
              </div>
            ))}
            <p style={{ fontFamily: "'Karla', sans-serif", fontSize: 11, fontWeight: 600, color: T.warmGrayLight, letterSpacing: "0.16em", textTransform: "uppercase", marginTop: 48 }}>{sp.menuFoot}</p>
          </FadeIn>
        </div>
      </section>

      {/* ─── RESERVE (Cal.com) ─── */}
      <section id="reserve" style={{ background: T.ivory, position: "relative", overflow: "hidden", borderTop: `1px solid ${T.ivoryDark}` }}>
        <div style={{ position: "absolute", top: 40, left: "6%", pointerEvents: "none" }}><StarBurst size={44} opacity={0.05} color={T.crimson} /></div>
        <div style={{ ...sectionPad, maxWidth: 900 }}>
          <FadeIn style={{ textAlign: "center", marginBottom: 40 }}>
            <Divider color={T.crimson} opacity={0.2} width={120} />
            <div style={{ height: 28 }} />
            <h2 style={{ ...headingStyle(), textAlign: "center" }}>{t.reserve.title}</h2>
            <p style={{ ...subStyle(), margin: "0 auto 8px" }}>{t.reserve.text}</p>
            <p style={{ fontFamily: "'Karla', sans-serif", fontSize: 13, color: T.warmGrayLight, margin: "0 auto" }}>
              {t.reserve.privatePre}
              <a href={`${t.home}#contact`} style={{ color: T.crimson, textDecoration: "underline", textUnderlineOffset: 3 }}>{t.reserve.privateLink}</a>{t.reserve.privatePost}
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <LazyMount>
              <CalEmbed workshopId="supper" loadingText={t.reserve.loading} unavailableText={t.reserve.unavailable} />
            </LazyMount>
          </FadeIn>

          <div style={{ textAlign: "center", marginTop: 24 }}>
            <a href={`https://cal.com/nomadkuche/${slug}`} target="_blank" rel="noopener" onClick={(e) => { e.currentTarget.href = `https://cal.com/nomadkuche/${slug}?source=${encodeURIComponent(getSource())}`; track("cal_fallback_click"); }} style={{ display: "inline-block", padding: "12px 8px", fontFamily: "'Karla', sans-serif", fontSize: 13, color: T.warmGray, textDecoration: "none" }}>
              {t.reserve.troublePre}<span style={{ color: T.crimson, textDecoration: "underline", textUnderlineOffset: 3 }}>{t.reserve.troubleLink}</span>
            </a>
          </div>

          <div style={{ textAlign: "center", marginTop: 32, fontFamily: "'Karla', sans-serif", fontSize: 14, color: T.warmGray, lineHeight: 2 }}>
            <p>
              {sp.alsoPre}
              {t.workshop.items.map((w, i) => (
                <span key={w.id}>{i > 0 && " · "}<a href={PAGES[w.id][lang]} style={{ color: T.crimson, fontWeight: 600 }}>{w.title}</a></span>
              ))}
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
}
