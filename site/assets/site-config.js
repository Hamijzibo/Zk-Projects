// ============================================================
//  ZK Project · links do site
//  Muda só o que está entre aspas. O que ficar vazio ("") não aparece no site.
// ============================================================
window.ZK = {
  // Manutenção: põe true para mostrar o aviso de manutenção em todas as páginas.
  // Para veres o site na mesma durante a manutenção, junta ?preview ao endereço (ex.: zkmoddashboard.com/?preview).
  maintenance: false,

  // Abas escondidas: "bot", "scripts", "roadmap", "support". Para mostrar todas: hide: []
  hide: ["scripts"],
  hide: ["roadmap"],

  // Bot de moderação
  botInvite: "https://discord.com/oauth2/authorize?client_id=1585658337364803646&permissions=2253226012437686&scope=bot+applications.commands",
  botDashboard: "https://painel.zkmoddashboard.com",

  // Os teus links
  store: "",                    // a tua loja Tebex, ex.: "https://zkscripts.tebex.io"
  discordServer: "https://discord.gg/mrSr2xSJfc",            // convite do teu Discord, ex.: "https://discord.gg/xxxxxxx"
  github: "hhttps://github.com/Hamijzibo/Zk-Projects",                   // ex.: "hhttps://github.com/teu_nick/o teu trabalho"
  contactEmail: "",             // ex.: "contacto@zkmoddashboard.com" (usado nos Termos e na Privacidade)

  // Doações
  paypal: "",                   // ex.: "https://www.paypal.com/donate/?hosted_button_id=XXXX" ou "https://paypal.me/teunome"
  revolut: "",                  // ex.: "https://revolut.me/teunome"
  kofi: "",                     // opcional, ex.: "https://ko-fi.com/teunome"

  // Carteiras de cripto: copia o endereço com cuidado. Apaga as linhas que não usares.
  crypto: [
    { name: "Bitcoin", network: "BTC", address: "bc1qx5w8pezyc6httpszjqurlntsgkfny4tfrj0ak9" },
    { name: "Ethereum", network: "ERC-20", address: "0x05a2a3252573Af613e1EB29658Db2aD3E253CC83" },
    { name: "USDT", network: "TRC-20", address: "" },
    { name: "Solana", network: "SOL", address: "AVGQAJQuD7kgqUMzxqQXx4dtKUyrC74ezXxHVmwBqRAC" },
  ],
};
