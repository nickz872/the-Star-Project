import { StarFeedPreview } from "./StarFeedPreview";
export function FeedSection() {
  return (
    <section id="star-feed" className="section alt"><div className="wrap split"><div><p className="eyebrow">The Star Feed</p><h2>Doing good is worth <span className="gradient">bragging about.</span></h2><p className="body-copy">Recognition isn&apos;t the opposite of altruism. The Star Feed will give people a space to share acts of kindness, acknowledge contributions and inspire the next positive action.</p><ul className="list-check"><li>Celebrate human and AI-assisted achievements.</li><li>Recognize community members, volunteers and organizations.</li><li>Share verified outcomes without exposing private struggles.</li><li>Encourage genuine impact—not popularity at someone else&apos;s expense.</li></ul><p className="status">The feed below is an interactive concept preview. These are illustrative examples, not real user posts.</p></div>
<StarFeedPreview /></div></section>
  );
}
