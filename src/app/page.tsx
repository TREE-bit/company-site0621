import { SurveyForm } from "@/components/survey/SurveyForm";

export default function Home() {
  return (
    <div className="min-h-full bg-slate-100">
      <header className="border-b border-sky-100 bg-white">
        <div className="mx-auto max-w-2xl px-4 py-6">
          <h1 className="text-xl font-bold text-slate-800">施工日志填报</h1>
          <p className="mt-1 text-sm text-slate-500">
            请如实填写当日施工情况，带
            <span className="text-sky-500"> * </span>
            为必填项
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-8">
        <SurveyForm />
      </main>

      <footer className="pb-8 text-center text-xs text-slate-400">
        施工日志管理系统
      </footer>
    </div>
  );
}
