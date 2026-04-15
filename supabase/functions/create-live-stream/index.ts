import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

// ✅ 1. ตั้งค่า Header เพื่ออนุญาตให้แอปมือถือคุยกับ Server ได้
const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

const MUX_TOKEN_ID = Deno.env.get("MUX_TOKEN_ID");
const MUX_TOKEN_SECRET = Deno.env.get("MUX_TOKEN_SECRET");

// เช็คว่ามีค่าไหม (จะโชว์ใน Logs ของ Supabase)
console.log("Checking Mux Keys...");
if (!MUX_TOKEN_ID || !MUX_TOKEN_SECRET) {
  console.error("Missing Mux Tokens in Secrets!");
} else {
  console.log("Tokens found, length ID:", MUX_TOKEN_ID.length);
}

serve(async (req) => {
  // ✅ 2. จัดการเรื่อง "Preflight" (เบราว์เซอร์/แอปจะส่ง OPTIONS มาเช็คก่อน)
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const MUX_TOKEN_ID = Deno.env.get("MUX_TOKEN_ID")
    const MUX_TOKEN_SECRET = Deno.env.get("MUX_TOKEN_SECRET")

    const response = await fetch("https://api.mux.com/video/v1/live-streams", {
      method: "POST",
      headers: {
        "Authorization": `Basic ${btoa(`${MUX_TOKEN_ID}:${MUX_TOKEN_SECRET}`)}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        playback_policy: ["public"],
        new_asset_settings: { 
          playback_policy: ["public"] 
        },
        test: true 
      }),
    })

    const result = await response.json()

    // ✅ 3. ส่งข้อมูลกลับพร้อม corsHeaders
    return new Response(JSON.stringify(result.data), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: response.status,
    })

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
      status: 500,
    })
  }
})