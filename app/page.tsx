import HomeSection from '@/components/HomeSection';



export default function HomePage() {

  return (
    <div className="flex flex-col min-h-screen font-body bg-background">
      <main className="text-sm my-5 mx-5 font-mono">
        <HomeSection />
      </main>
    </div>
  );
}