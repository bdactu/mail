export async function GET() {
  return Response.json({
    service: "BD Actu Mail",
    version: "1.0.0",
    website: "online",
    database: "not_configured",
    mailProvider: "not_configured",
    independentMailboxes: false,
    registration: "disabled"
  });
}
