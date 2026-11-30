import ProjectArchive, { archiveMetadata } from "@/components/ProjectArchive";

export const metadata = archiveMetadata("en");

export default function ProjectsPage() {
  return <ProjectArchive locale="en" />;
}
