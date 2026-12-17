import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm';
const SUPABASE_URL='https://szuwxrfwlbzbpmyngqnq.supabase.co';
const SUPABASE_PUBLISHABLE_KEY='sb_publishable_o3m5g5--niAvNNPxVzc7SA_j1vWKHYD';
const supabase=createClient(SUPABASE_URL,SUPABASE_PUBLISHABLE_KEY);
const signInLink=document.getElementById('signInNav');
async function syncSignInLink(){
  if(!signInLink)return;
  const {data}=await supabase.auth.getSession();
  signInLink.classList.toggle('hidden',!!data.session?.user);
}
syncSignInLink();
supabase.auth.onAuthStateChange(()=>syncSignInLink());
