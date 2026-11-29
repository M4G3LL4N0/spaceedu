import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MapPin, Orbit, Rocket } from "lucide-react";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import MissionStatusBadge from "@/components/missions/MissionStatusBadge";
import { missions } from "@/data/missions";

type MissionPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return missions.map((mission) => ({ slug: mission.slug }));
}

export async function generateMetadata({ params }: MissionPageProps): Promise<Metadata> {
  const { slug } = await params;
  const mission = missions.find((item) => item.slug === slug);

  if (!mission) {
    return { title: "Mission not found · SpaceEdu" };
  }

  return {
    title: `${mission.name} · SpaceEdu`,
    description: mission.summary,
  };
}

export default async function MissionDetailPage({ params }: MissionPageProps) {
  const { slug } = await params;
  const mission = missions.find((item) => item.slug === slug);

  if (!mission) {
    notFound();
  }

  const relatedMissions = mission.related
    .map((relatedSlug) => missions.find((item) => item.slug === relatedSlug))
    .filter((item) => item !== undefined);

  return (
    <PageShell>
      <section className="subpage-hero">
        <Link href="/missions" className="inline-link">
          <ArrowLeft size={16} />
          All missions
        </Link>
        <div className="mt-6">
          <MissionStatusBadge statusType={mission.statusType} status={mission.status} />
        </div>
        <p className="section-kicker mt-4">{mission.program} · {mission.category}</p>
        <h1 className="subpage-title">{mission.name}</h1>
        <p className="subpage-text">{mission.summary}</p>
        <div className="tag-row">
          {mission.tags.map((tag) => (
            <span key={tag} className="tag-pill">{tag}</span>
          ))}
        </div>
      </section>

      <section className="section tight-top">
        <div className="mission-layout">
          <article className="content-card glass">
            <div className="card-label">
              <Orbit size={16} />
              <span>Why this mission matters</span>
            </div>
            <p>{mission.whyItMatters}</p>
            <h2 className="mt-8 text-xl font-semibold">Mission objectives</h2>
            <ul className="mt-4 list-disc space-y-3 pl-5">
              {mission.objectives.map((objective) => (
                <li key={objective}>{objective}</li>
              ))}
            </ul>
          </article>

          <aside className="content-card glass" aria-label="Mission overview">
            <div className="card-label">
              <Rocket size={16} />
              <span>Mission overview</span>
            </div>
            <dl className="mt-5 space-y-5">
              <div>
                <dt className="meta-label">Program</dt>
                <dd className="mt-1 font-semibold">{mission.program}</dd>
              </div>
              <div>
                <dt className="meta-label">Destination</dt>
                <dd className="mt-1 flex items-center gap-2 font-semibold"><MapPin size={16} />{mission.destination}</dd>
              </div>
              <div>
                <dt className="meta-label">Vehicle / architecture</dt>
                <dd className="mt-1 font-semibold">{mission.vehicle}</dd>
              </div>
              <div>
                <dt className="meta-label">Tracking context</dt>
                <dd className="mt-1">{mission.launchWindow}</dd>
              </div>
            </dl>
            <p className="mt-6 text-sm text-white/60">
              SpaceEdu is an educational prototype. This page organizes mission context and does not provide live telemetry.
            </p>
          </aside>
        </div>
      </section>

      <section className="section">
        <h2 className="section-heading">Mission pathway</h2>
        <div className="mission-grid mt-6">
          {mission.milestones.map((milestone) => (
            <article key={milestone.label} className="content-card glass">
              <p className="meta-label">{milestone.state}</p>
              <h3 className="mt-3 text-lg font-semibold">{milestone.label}</h3>
              <p className="mt-2">{milestone.detail}</p>
            </article>
          ))}
        </div>
      </section>

      {relatedMissions.length > 0 && (
        <section className="section">
          <h2 className="section-title">Explore connected missions</h2>
          <div className="mission-grid mt-6">
            {relatedMissions.map((related) => (
              <Link key={related.slug} href={`/missions/${related.slug}`} className="related-card glass">
                <span className="meta-label">{related.program} · {related.destination}</span>
                <strong className="mt-3">{related.name}</strong>
                <span>{related.summary}</span>
                <span className="inline-link mt-4">Open mission <ArrowRight size={16} /></span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </PageShell>
  );
}
