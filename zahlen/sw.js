// Zeigt Mitteilungen der Seite „Zahlen“, auch wenn sie geschlossen ist. Speichert nichts zwischen.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data.json(); } catch { /* dann eben allgemein */ }
  e.waitUntil(self.registration.showNotification(d.titel ?? "dovelle Zahlen", { body: d.text ?? "Es gibt etwas Neues.", tag: d.tag, icon: "icon-512.png" }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: "window" }).then((offen) => offen.length ? offen[0].focus() : self.clients.openWindow("./")));
});
