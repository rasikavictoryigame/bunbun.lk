//const API_URL = "https://cms.bunbun.lk/api";
const API_URL = `${process.env.NEXT_PUBLIC_API_URL}/api`;

export async function getMenu() {
  const res = await fetch(`${API_URL}/menu`, {
    cache: "no-store",
  });

  return res.json();
}

export async function getTodayOffer() {
  const res = await fetch(`${API_URL}/offers/today`, {
    cache: "no-store",
  });

  return res.json();
}

export async function placeOrder(data: any) {
  const res = await fetch(`${API_URL}/orders`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
}