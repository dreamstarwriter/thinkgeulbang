import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { ReviewCards } from "@/components/review-cards";
import { reviewGroups, type ReviewGroup } from "@/content/review-groups";
import { getPublicReviews } from "@/content/reviews.server";

const programs = reviewGroups.flatMap(group => group.programs.map(([id,label]) => [id,label] as const));

export async function ReviewPage({group}: {group: ReviewGroup}) {
  return <><Header /><main id="main" className="writing-class review-page">
    <section className="review-hero"><div className="wrap">
      <p className="eyebrow">CLASS REVIEWS</p><h1>{group.title}</h1>
    </div></section>
    <section className="wrap review-content">
      <h2>수강 후기</h2>
      <ReviewCards items={(await getPublicReviews()).filter(item=>item.category===group.slug)} programs={group.programs} filter />
    </section>
  </main><Footer /></>;
}

export async function ProgramReviewList({path, title = "수강 후기", excludeIds = []}: {path: string; title?: string; excludeIds?: readonly string[]}) {
  const items = (await getPublicReviews()).filter(item=>item.programPath === path && !excludeIds.includes(item.id));
  if (!items.length) return null;
  return <section className="wrap program-section-band review-content"><h2>{title}</h2><ReviewCards items={items} programs={programs} /></section>;
}

export async function FeaturedReviewList() {
  const publicReviews = await getPublicReviews();
  // Keep the operator-selected featured items first. Fill an unused home slot
  // only from the already approved/public adult writing text reviews.
  const featured = publicReviews.filter(item=>item.featured).slice(0,3);
  const used = new Set(featured.map(item=>item.id));
  const eligible = publicReviews.filter(item=>!used.has(item.id) && item.type==="text" &&
    ["book-writing","writing","published"].includes(item.category));
  const freeClass = eligible.find(item=>item.program==="free-class" &&
    item.title==="글쓰기를 다시 시작하고 싶어 신청한 무료 특강");
  const fill = freeClass ? [freeClass,...eligible.filter(item=>item.id!==freeClass.id)] : eligible;
  const items = [...featured,...fill].slice(0,3);
  return items.length ? <ReviewCards items={items} programs={programs} /> : null;
}
