import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
const SUPABASE_URL='https://szuwxrfwlbzbpmyngqnq.supabase.co';
const SUPABASE_PUBLISHABLE_KEY='sb_publishable_o3m5g5--niAvNNPxVzc7SA_j1vWKHYD';
const supabase=createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY);
function applyAuthState(isSignedIn){
  document.querySelectorAll('[data-auth="signed-out"]').forEach(el=>el.classList.toggle('hidden',isSignedIn));
  document.querySelectorAll('[data-auth="signed-in"]').forEach(el=>el.classList.toggle('hidden',!isSignedIn));
}
async function syncAuthState(){
  const {data,error}=await supabase.auth.getSession();
  if(error){console.error('NEXORA session check failed:',error);return;}
  applyAuthState(!!data.session?.user);
}
syncAuthState();
supabase.auth.onAuthStateChange((_event,session)=>applyAuthState(!!session?.user));
