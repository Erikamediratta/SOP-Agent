import { supabase } from "@/lib/supabase";

export default async function Home(){
  const {data,error}= await supabase.from("sops").select("*");



  return (
    <main>
      <h1>SOP Agent System</h1>
      <p>Connection test:</p>
      {error && <p>Error: {error.message}</p>}
      {!error && <p>Success! Found {data?.length ?? 0} SOPs in the database (should be 0 for now, that's expected).</p>}
    </main>
  )
}