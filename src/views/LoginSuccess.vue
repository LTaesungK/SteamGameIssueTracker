<template>
  <div class="p-6">
    <h1>Finishing login…</h1>
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { useRouter } from "vue-router";
import { useAuth } from "../stores/auth.js";

const router = useRouter();
const { setLogin } = useAuth();

onMounted(async () => {
  const params = new URLSearchParams(window.location.search);
  const steamId = params.get("steamId");

  if (!steamId) {
    router.replace("/");
    return;
  }

 
  try {
    const res = await fetch(
      `https://api.steampowered.com/ISteamUser/GetPlayerSummaries/v2/?key=YOUR_STEAM_API_KEY&steamids=${steamId}`
    );
    const data = await res.json();
    const profile = data?.response?.players?.[0] || null;

    setLogin(steamId, profile);
  } catch (e) {
    
    setLogin(steamId, null);
  }


  router.replace("/");
});
</script>
