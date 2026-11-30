import ProjectArchive, { archiveMetadata } from "@/components/ProjectArchive";

export const metadata = archiveMetadata("zh");

export default function ProjectsPage() {
  return <ProjectArchive locale="zh" />;
}
