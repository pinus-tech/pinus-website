import Link from "next/link";
import {
  COMMITTEE_GROUP_PHOTOS,
  COMMITTEE_MEMBERS,
} from "@/lib/data/committee";
import {
  GROUP_ORDER,
  GROUP_LABELS,
  slugifyAnchor,
} from "@/lib/content/committee-groups";
import CommitteeGroup from "./CommitteeGroup";

export default function CommitteePage() {
  const groups = [
    ...new Set(COMMITTEE_MEMBERS.map((member) => member.committeeGroup)),
  ];
  const ordered = [
    ...GROUP_ORDER.filter((name) => groups.includes(name)),
    ...groups.filter(
      (name) => !(GROUP_ORDER as readonly string[]).includes(name),
    ),
  ];
  return (
    <>
      <nav
        aria-label="Committee groups"
        className="mb-10 flex gap-4 overflow-x-auto pb-3"
      >
        {ordered.map((name) => (
          <Link
            key={name}
            href={`#${slugifyAnchor(name)}`}
            className="shrink-0 rounded-xl bg-blue-main px-4 py-2 text-white hover:bg-blue-main/90"
          >
            {GROUP_LABELS[name] ?? name}
          </Link>
        ))}
      </nav>
      <div className="space-y-16">
        {ordered.map((name) => (
          <CommitteeGroup
            key={name}
            name={name}
            photo={COMMITTEE_GROUP_PHOTOS[name]}
            members={COMMITTEE_MEMBERS.filter(
              (member) => member.committeeGroup === name,
            )}
          />
        ))}
      </div>
    </>
  );
}
