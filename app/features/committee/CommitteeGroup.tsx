import {
  CommCard,
  CommCardDescription,
  CommCardHeader,
  CommCardImage,
  CommCardTitle,
} from "@/app/components/ui/committee-card";
import type { CommitteeMember } from "@/lib/data/committee";
import { GROUP_LABELS, slugifyAnchor } from "@/lib/content/committee-groups";

export default function CommitteeGroup({
  name,
  photo,
  members,
}: {
  name: string;
  photo?: string;
  members: CommitteeMember[];
}) {
  const label = GROUP_LABELS[name] ?? name;
  return (
    <section
      id={slugifyAnchor(name)}
      aria-labelledby={`${slugifyAnchor(name)}-heading`}
      className="scroll-mt-24"
    >
      <h2
        id={`${slugifyAnchor(name)}-heading`}
        className="mb-4 text-center text-xl font-semibold"
      >
        {label}
      </h2>
      {photo?.trim() && (
        <img
          src={photo}
          alt={`${label} group`}
          className="mx-auto mb-6 aspect-[21/9] w-full rounded-xl object-cover"
        />
      )}
      <div className="mx-auto flex max-w-4xl flex-wrap justify-center gap-5">
        {members.map((member) => (
          <div
            key={member.id}
            className="w-[calc(50%-10px)] md:w-[calc(33.333%-14px)]"
          >
            <CommCard>
              <CommCardImage
                src={member.photo?.trim() || "/test_img.jpg"}
                alt={member.name}
                width={256}
                height={224}
              />
              <CommCardHeader>
                <CommCardTitle>{member.name}</CommCardTitle>
                <CommCardDescription italic>{member.role}</CommCardDescription>
              </CommCardHeader>
            </CommCard>
          </div>
        ))}
      </div>
    </section>
  );
}
