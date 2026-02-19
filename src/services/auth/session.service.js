export async function getSession(){
  const res = await fetch("/api/auth/me");
  if(!res.ok) return null;
  return await res.json();
}
