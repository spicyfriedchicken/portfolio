// app/blogs/page.tsx
import AchievementLayout from "@/components/AchievementLayout";

export default function Page() {
  return (
    <div className="flex flex-col min-h-screen font-body font-mono bg-background ">
      <main className="text-sm my-5 mx-5">
        <AchievementLayout />
      </main>
    </div>
  );
}
