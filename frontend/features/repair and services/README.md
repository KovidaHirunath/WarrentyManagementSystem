# Repairs & Service

**Owner:** Chamod Bindusara

Request a repair for a registered product and follow the status of recent repair requests.

Put this feature's components, API calls and types here. Pages go in `app/(portal)/repairs/`.

- `types.ts` – shapes of a repair request and of a product that can be repaired
- `data.ts` – mock data and form options; replace the `get…()` functions with real API calls later
- `format.ts` – date formatting and status badge colours
- `components/RepairRequestForm.tsx` – the "Request a repair" form (client component)
- `components/RecentRequests.tsx` – the "Recent requests" cards
- API: `app/api/repairs/route.ts` – placeholder `POST` that accepts a new request
