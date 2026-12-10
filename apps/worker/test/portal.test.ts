import { beforeEach, describe, expect, it } from "vitest";
import { api, clock, createShop, reset, signToken, tue, uniq, type Shop } from "./helpers";

beforeEach(reset);

describe("portal do cliente: consultar, remarcar e dono vendo todas as agendas", () => {
  let S: Shop;
  let tok: string;
  beforeEach(async () => {
    clock.ms = Date.UTC(2026, 10, 6, 15, 0, 0);
    S = await createShop("por");
    tok = await signToken({ uid: uniq("cli-"), email: "cli@teste.com", verified: true });
  });

  it("lista traz dados para remarcar/repetir e o cliente remarca sozinho", async () => {
    const bk = await api("POST", `/api/me/units/${S.slug}/appointments`, { token: tok, body: { name: "Cli", phone: "71988887777", professionalId: S.proId, serviceIds: [S.serviceId], startsAt: tue(10) } });
    expect(bk.status, JSON.stringify(bk.body)).toBe(201);
    const a = (await api("GET", "/api/me/appointments", { token: tok })).body.appointments[0];
    expect(a).toMatchObject({ professional_id: S.proId, service_ids: S.serviceId, unit_slug: S.slug, unit_timezone: "America/Sao_Paulo" });
    const mv = await api("POST", `/api/me/appointments/${a.id}/reschedule`, { token: tok, body: { startsAt: tue(14) } });
    expect(mv.status, JSON.stringify(mv.body)).toBe(200);
    const b = (await api("GET", "/api/me/appointments", { token: tok })).body.appointments[0];
    expect(Date.parse(b.starts_at)).toBe(Date.parse(tue(14)));
  });

  it("outro cliente não remarca horário alheio (404)", async () => {
    const bk = await api("POST", `/api/me/units/${S.slug}/appointments`, { token: tok, body: { name: "Cli", phone: "71988887777", professionalId: S.proId, serviceIds: [S.serviceId], startsAt: tue(10) } });
    const other = await signToken({ uid: uniq("o-"), email: "o@teste.com", verified: true });
    expect((await api("POST", `/api/me/appointments/${bk.body.appointment.id}/reschedule`, { token: other, body: { startsAt: tue(15) } })).status).toBe(404);
  });

  it("dono vê a agenda de todos os barbeiros e remarca; detalhe traz service_id", async () => {
    await api("POST", `/api/me/units/${S.slug}/appointments`, { token: tok, body: { name: "Cli", phone: "71988887777", professionalId: S.proId, serviceIds: [S.serviceId], startsAt: tue(10) } });
    const from = tue(0), to = tue(23);
    const list = await api("GET", `/api/orgs/${S.orgId}/appointments?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&unitId=${S.unitId}`, { token: S.ownerToken });
    expect(list.body.appointments).toHaveLength(1);
    const id = list.body.appointments[0].id;
    const det = await api("GET", `/api/orgs/${S.orgId}/appointments/${id}`, { token: S.ownerToken });
    expect(det.body.items[0].service_id).toBe(S.serviceId);
    const mv = await api("POST", `/api/orgs/${S.orgId}/appointments/${id}/reschedule`, { token: S.ownerToken, body: { startsAt: tue(16) } });
    expect(mv.status, JSON.stringify(mv.body)).toBe(200);
  });
});
