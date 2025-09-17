const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export async function setupConnections() {
  await delay(600);
  return { message: "Connections configured successfully" };
}

export async function deleteWebhooks() {
  await delay(500);
  return { message: "Webhooks deleted successfully" };
}

export async function simulateMerchants() {
  await delay(800);
  return { message: "Merchant form submissions completed" };
}

export async function setupForms() {
  await delay(700);
  return { message: "Forms configured successfully" };
}

export async function generateFormLink() {
  await delay(400);
  const link = `https://example.com/form/${Math.random()
    .toString(36)
    .slice(2, 8)}`;
  return { link };
}
