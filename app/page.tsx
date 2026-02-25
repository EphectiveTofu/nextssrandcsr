import UsernameForm from "./components/UsernameForm";

export default function Home() {
  console.log("Rendering Home component");
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="">
        <h1 className="text-3xl">Next JS SSR and CSR</h1>
        <UsernameForm />
      </main>
    </div>
  );
}
