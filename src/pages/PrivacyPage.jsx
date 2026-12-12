import { EditableText } from "../cms/EditableText";

/* Privacy policy (/#privacy). Every heading & paragraph is an editor key (privacy.*), so Sam can change the words herself. */
const SECTIONS = ["who", "collect", "use", "tools", "cookies", "connected", "choices", "changes"];

function PrivacyPage() {
  return (
    <div className="sb-home sb-inner">
      <section className="sb-page-hero">
        <div className="sb-wrap">
          <h1><EditableText contentKey="privacy.hero.heading" as="span" /></h1>
          <p className="sb-script"><EditableText contentKey="privacy.hero.updated" as="span" /></p>
        </div>
      </section>
      <section className="sb-band" aria-label="privacy policy">
        <div className="sb-wrap">
          <div className="sb-legal">
            <p><EditableText contentKey="privacy.intro" as="span" /></p>
            {SECTIONS.map((s) => (
              <div key={s}>
                <h2 className="is-small"><EditableText contentKey={`privacy.${s}.heading`} as="span" /></h2>
                <p><EditableText contentKey={`privacy.${s}.body`} as="span" /></p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default PrivacyPage;
