import { ProjectList } from 'public/data/projectList';  // Import the array directly
import ProjectPage from '@/components/ProjectPage';

export default function Projects() {
  const searchQuery = '';
  const activeTag = 'All';

  return (
    <div className="flex flex-col min-h-screen font-body font-mono bg-background">
      <main className="text-sm my-5 mx-5">
        <ProjectPage 
          projects={ProjectList}  
          searchQuery={searchQuery} 
          activeTag={activeTag} 
        />
      </main>
    </div>
  );
}